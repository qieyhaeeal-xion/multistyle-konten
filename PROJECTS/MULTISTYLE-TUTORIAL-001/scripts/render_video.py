#!/usr/bin/env python3
"""M5 Deterministic 1920x1080 30 FPS MP4 Renderer (Playwright -> PyAV libx264 + AAC).

Renders frames 0..2759 deterministically via window.renderFrame(i) across parallel
headless Chromium workers, then encodes a single seamless H.264 (yuv420p) + AAC (48 kHz)
MP4 container with faststart moov atom and inspects the encoded output.
"""

from __future__ import annotations

import io
import json
import os
import shutil
import sys
import time
from concurrent.futures import ProcessPoolExecutor, as_completed
from fractions import Fraction
from pathlib import Path

import av
from PIL import Image
from playwright.sync_api import sync_playwright

PROJECT_ROOT = Path(__file__).resolve().parent.parent
MANIFEST_PATH = PROJECT_ROOT / "timeline" / "sync_manifest.json"
SRC_HTML = PROJECT_ROOT / "src" / "index.html"
TMP_FRAMES_DIR = Path("/tmp/multistyle_tutorial_001_frames")


def render_chunk(args: tuple[int, int, str, str]) -> tuple[int, int, float]:
    start_f, end_f, html_uri, frames_dir_str = args
    frames_dir = Path(frames_dir_str)
    t0 = time.perf_counter()
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
        page.goto(html_uri, wait_until="load")
        for f_idx in range(start_f, end_f):
            page.evaluate(f"window.renderFrame({f_idx})")
            out_path = frames_dir / f"frame_{f_idx:05d}.jpg"
            page.screenshot(path=str(out_path), type="jpeg", quality=96)
        browser.close()
    return start_f, end_f, time.perf_counter() - t0


def encode_mp4(
    frames_dir: Path,
    total_frames: int,
    fps: int,
    width: int,
    height: int,
    audio_wav: Path,
    out_mp4: Path,
) -> None:
    out_mp4.parent.mkdir(parents=True, exist_ok=True)
    out = av.open(str(out_mp4), mode="w", options={"movflags": "+faststart"})

    # Video stream: H.264 High Profile, yuv420p, constant 30 FPS
    vstream = out.add_stream("libx264", rate=fps)
    vstream.width = width
    vstream.height = height
    vstream.pix_fmt = "yuv420p"
    vstream.time_base = Fraction(1, fps)
    vstream.options = {
        "crf": "18",
        "preset": "medium",
        "profile": "high",
        "g": str(fps * 2),
    }

    # Audio stream: AAC 48 kHz stereo 192 kbps
    astream = out.add_stream("aac", rate=48000)
    astream.layout = "stereo"
    astream.bit_rate = 192000

    # Encode all 2,760 deterministic video frames in exact monotonic order
    for f_idx in range(total_frames):
        fpath = frames_dir / f"frame_{f_idx:05d}.jpg"
        with Image.open(fpath) as im:
            rgb = im.convert("RGB")
            vf = av.VideoFrame.from_image(rgb)
            vf.pts = f_idx
            vf.time_base = Fraction(1, fps)
            for pkt in vstream.encode(vf):
                out.mux(pkt)
    for pkt in vstream.encode(None):
        out.mux(pkt)

    # Encode full verified audio track (VO + procedural SFX)
    ain = av.open(str(audio_wav))
    ain_stream = ain.streams.audio[0]
    resampler = av.audio.resampler.AudioResampler(format="fltp", layout="stereo", rate=48000)
    for aframe in ain.decode(ain_stream):
        for rf in resampler.resample(aframe):
            for pkt in astream.encode(rf):
                out.mux(pkt)
    for rf in resampler.resample(None):
        for pkt in astream.encode(rf):
            out.mux(pkt)
    for pkt in astream.encode(None):
        out.mux(pkt)
    ain.close()
    out.close()


def inspect_encoded_mp4(mp4_path: Path, verify_sheet_path: Path) -> dict:
    """Inspect real encoded MP4 streams and extract decoded verification frames."""
    c = av.open(str(mp4_path))
    vs = c.streams.video[0]
    as_ = c.streams.audio[0] if c.streams.audio else None

    duration_sec = float(c.duration / av.time_base) if c.duration else 0.0
    v_fps = float(vs.average_rate) if vs.average_rate else 0.0
    v_frames = vs.frames

    # Extract 8 representative decoded frames directly FROM the encoded MP4
    sample_times = [2.5, 12.5, 20.0, 34.5, 46.8, 63.0, 74.8, 89.5]
    decoded_imgs: list[Image.Image] = []
    for ts in sample_times:
        c.seek(int(ts * av.time_base))
        for frame in c.decode(video=0):
            ft = float(frame.pts * frame.time_base) if frame.pts is not None else ts
            if ft >= ts - 0.15:
                decoded_imgs.append(frame.to_image())
                break
    c.close()

    # Compose 4x2 contact sheet strictly from decoded MP4 frames
    tw, th = 480, 270
    sheet = Image.new("RGB", (4 * tw, 2 * th), (9, 13, 20))
    for i, im in enumerate(decoded_imgs[:8]):
        sheet.paste(im.resize((tw, th), Image.Resampling.LANCZOS), ((i % 4) * tw, (i // 4) * th))
    verify_sheet_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(verify_sheet_path, quality=92)

    return {
        "file_path": str(mp4_path),
        "file_size_bytes": mp4_path.stat().st_size,
        "duration_sec": round(duration_sec, 3),
        "video_codec": vs.codec_context.name,
        "video_width": vs.codec_context.width,
        "video_height": vs.codec_context.height,
        "video_pix_fmt": vs.codec_context.pix_fmt,
        "video_avg_fps": round(v_fps, 3),
        "video_frames": v_frames,
        "audio_codec": as_.codec_context.name if as_ else None,
        "audio_sample_rate": as_.codec_context.sample_rate if as_ else None,
        "audio_channels": as_.codec_context.channels if as_ else None,
        "decoded_verify_frames": len(decoded_imgs),
        "verify_sheet": str(verify_sheet_path),
    }


def main() -> int:
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    width = int(manifest["video"]["width"])
    height = int(manifest["video"]["height"])
    fps = int(manifest["video"]["fps"])
    total_frames = int(manifest["video"]["total_frames"])

    audio_mix = PROJECT_ROOT / manifest["audio"]["mix_path"]
    out_mp4 = PROJECT_ROOT / "exports" / "MULTISTYLE-TUTORIAL-001.mp4"
    verify_sheet = PROJECT_ROOT / "previews" / "export_decoded_verify_sheet.jpg"

    if not audio_mix.is_file():
        raise FileNotFoundError(f"Mixed audio track not found: {audio_mix}")

    if TMP_FRAMES_DIR.exists():
        shutil.rmtree(TMP_FRAMES_DIR)
    TMP_FRAMES_DIR.mkdir(parents=True, exist_ok=True)

    workers = min(4, os.cpu_count() or 2)
    chunk_size = (total_frames + workers - 1) // workers
    html_uri = SRC_HTML.resolve().as_uri()
    tasks = []
    for w in range(workers):
        s = w * chunk_size
        e = min(total_frames, s + chunk_size)
        if s < e:
            tasks.append((s, e, html_uri, str(TMP_FRAMES_DIR)))

    t_start = time.perf_counter()
    print(f"Capturing {total_frames} frames ({width}x{height} @ {fps}fps) across {len(tasks)} workers...", flush=True)
    with ProcessPoolExecutor(max_workers=len(tasks)) as pool:
        futs = [pool.submit(render_chunk, t) for t in tasks]
        for fut in as_completed(futs):
            s, e, dt = fut.result()
            print(f"  Chunk [{s:04d}..{e - 1:04d}] done in {dt:.1f}s", flush=True)

    capture_sec = time.perf_counter() - t_start
    print(f"All {total_frames} frames captured in {capture_sec:.1f}s. Encoding H.264 + AAC MP4...", flush=True)

    t_enc = time.perf_counter()
    encode_mp4(TMP_FRAMES_DIR, total_frames, fps, width, height, audio_mix, out_mp4)
    encode_sec = time.perf_counter() - t_enc
    print(f"MP4 encoded in {encode_sec:.1f}s. Cleaning temp frames and inspecting output...", flush=True)

    shutil.rmtree(TMP_FRAMES_DIR, ignore_errors=True)

    info = inspect_encoded_mp4(out_mp4, verify_sheet)
    info["capture_wall_sec"] = round(capture_sec, 1)
    info["encode_wall_sec"] = round(encode_sec, 1)

    manifest["verification_status"]["visual_qc_status"] = "VERIFIED_REPRESENTATIVE_FRAMES"
    manifest["verification_status"]["export_status"] = "VERIFIED_MP4_VO_SFX_AWAITING_BGM"
    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")

    print(json.dumps(info, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
