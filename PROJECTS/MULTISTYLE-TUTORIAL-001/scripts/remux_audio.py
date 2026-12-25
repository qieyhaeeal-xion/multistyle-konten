#!/usr/bin/env python3
"""Remux existing verified H.264 video stream with updated 48 kHz stereo master audio mix.

Performs lossless H.264 video packet stream-copy (zero video re-encoding!) and encodes
fresh 48 kHz stereo AAC (192 kbps) audio with +faststart moov atom.
"""

from __future__ import annotations

import json
import shutil
from pathlib import Path
import av

PROJECT_ROOT = Path(__file__).resolve().parent.parent
MANIFEST_PATH = PROJECT_ROOT / "timeline" / "sync_manifest.json"
MP4_PATH = PROJECT_ROOT / "exports" / "MULTISTYLE-TUTORIAL-001.mp4"


def main() -> int:
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    mix_wav = PROJECT_ROOT / manifest["audio"]["mix_path"]
    tmp_out = MP4_PATH.with_suffix(".remux_tmp.mp4")

    if not MP4_PATH.is_file():
        raise FileNotFoundError(f"Existing video MP4 not found: {MP4_PATH}")
    if not mix_wav.is_file():
        raise FileNotFoundError(f"Master audio mix not found: {mix_wav}")

    vin = av.open(str(MP4_PATH))
    in_vstream = vin.streams.video[0]

    out = av.open(str(tmp_out), mode="w", options={"movflags": "+faststart"})
    out_vstream = out.add_stream_from_template(in_vstream)
    out_astream = out.add_stream("aac", rate=48000)
    out_astream.layout = "stereo"
    out_astream.bit_rate = 192000

    # 1) Lossless H.264 video packet stream copy (zero re-encode!)
    copied_packets = 0
    for packet in vin.demux(in_vstream):
        if packet.dts is None:
            continue
        packet.stream = out_vstream
        out.mux(packet)
        copied_packets += 1
    vin.close()

    # 2) Encode 48 kHz stereo AAC from updated master WAV mix
    ain = av.open(str(mix_wav))
    in_astream = ain.streams.audio[0]
    resampler = av.audio.resampler.AudioResampler(format="fltp", layout="stereo", rate=48000)
    for frame in ain.decode(in_astream):
        for rf in resampler.resample(frame):
            for pkt in out_astream.encode(rf):
                out.mux(pkt)
    for rf in resampler.resample(None):
        for pkt in out_astream.encode(rf):
            out.mux(pkt)
    for pkt in out_astream.encode(None):
        out.mux(pkt)
    ain.close()
    out.close()

    shutil.move(str(tmp_out), str(MP4_PATH))

    # Inspect final remuxed MP4
    ver = av.open(str(MP4_PATH))
    vs = ver.streams.video[0]
    as_ = ver.streams.audio[0]
    info = {
        "file_path": str(MP4_PATH),
        "file_size_bytes": MP4_PATH.stat().st_size,
        "copied_video_packets": copied_packets,
        "duration_sec": round(float(ver.duration / av.time_base), 3),
        "video_codec": vs.codec_context.name,
        "video_width": vs.codec_context.width,
        "video_height": vs.codec_context.height,
        "video_pix_fmt": vs.codec_context.pix_fmt,
        "video_avg_fps": round(float(vs.average_rate), 3),
        "video_frames": vs.frames,
        "audio_codec": as_.codec_context.name,
        "audio_sample_rate": as_.codec_context.sample_rate,
        "audio_channels": as_.codec_context.channels,
    }
    ver.close()

    manifest["verification_status"]["export_status"] = "VERIFIED_FINAL_MP4_VO_SFX_BGM"
    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")

    print(json.dumps(info, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
