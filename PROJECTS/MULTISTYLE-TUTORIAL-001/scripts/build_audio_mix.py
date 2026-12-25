#!/usr/bin/env python3
"""M4 Audio Sync & Procedural SFX Mixer for MULTISTYLE-TUTORIAL-001.

Reads timeline/sync_manifest.json as the single canonical clock (92.00s, 48 kHz).
Synthesizes restrained procedural UI SFX and mixes with verified tutorial_vo_id.wav.
If external audio/music/tutorial_bgm.wav is later supplied, automatically ducks
and fades it around narration without modifying source audio files.
"""

from __future__ import annotations

import json
import math
import random
import struct
import wave
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent
MANIFEST_PATH = PROJECT_ROOT / "timeline" / "sync_manifest.json"
SR = 48000


def gen_card_enter(sr: int = SR) -> list[float]:
    """Subtle damped UI card-entrance tap (~48ms)."""
    n = int(sr * 0.048)
    out = []
    for i in range(n):
        t = i / sr
        env = math.exp(-t * 82.0) * min(1.0, i / (sr * 0.0025))
        sig = (
            0.65 * math.sin(2 * math.pi * 460.0 * t)
            + 0.35 * math.sin(2 * math.pi * 920.0 * t)
        )
        out.append(sig * env * 0.42)
    return out


def gen_select_tap(sr: int = SR) -> list[float]:
    """Crisp two-note subtle interface selection tap (~85ms)."""
    n = int(sr * 0.085)
    out = []
    for i in range(n):
        t = i / sr
        p1 = math.sin(2 * math.pi * 620.0 * t) * math.exp(-t * 58.0) * min(1.0, i / (sr * 0.002))
        t2 = max(0.0, t - 0.022)
        p2 = (
            math.sin(2 * math.pi * 880.0 * t2) * math.exp(-t2 * 45.0) * min(1.0, t2 / 0.0025)
            if t >= 0.022
            else 0.0
        )
        out.append((0.55 * p1 + 0.50 * p2) * 0.40)
    return out


def gen_transition_soft(sr: int = SR) -> list[float]:
    """Restrained low-passed airy accent for card reconfiguration (~220ms)."""
    n = int(sr * 0.22)
    rng = random.Random(42)
    lp = 0.0
    out = []
    for i in range(n):
        t = i / sr
        u = i / n
        env = math.sin(math.pi * u) ** 1.6
        # Gentle 1-pole low-pass filtered breath noise + warm low harmonic
        white = rng.uniform(-1.0, 1.0)
        lp = lp * 0.935 + white * 0.065
        tone = math.sin(2 * math.pi * (180.0 + 70.0 * u) * t) * 0.28
        out.append((lp * 1.45 + tone) * env * 0.30)
    return out


def gen_doc_whoosh(sr: int = SR) -> list[float]:
    """Smooth directional handoff swoosh + soft landing click (~300ms)."""
    n = int(sr * 0.30)
    rng = random.Random(108)
    lp = 0.0
    out = []
    for i in range(n):
        t = i / sr
        u = i / n
        env = math.sin(math.pi * u) ** 1.35
        # Subtle swept cutoff
        alpha = 0.04 + 0.11 * math.sin(math.pi * u)
        lp = lp * (1.0 - alpha) + rng.uniform(-1.0, 1.0) * alpha
        sweep = math.sin(2 * math.pi * (210.0 + 160.0 * u) * t) * 0.22
        land = 0.0
        if t >= 0.21:
            tl = t - 0.21
            land = math.sin(2 * math.pi * 540.0 * tl) * math.exp(-tl * 75.0) * 0.35
        out.append(((lp * 1.6 + sweep) * env + land) * 0.32)
    return out


def gen_confirm_chime(sr: int = SR) -> list[float]:
    """Calm warm confirmation chord (C5 + G5 + D6) for QC completion (~680ms)."""
    n = int(sr * 0.68)
    freqs = [(523.25, 0.0, 0.45), (783.99, 0.045, 0.35), (1174.66, 0.095, 0.20)]
    out = []
    for i in range(n):
        t = i / sr
        val = 0.0
        for f, delay, amp in freqs:
            if t >= delay:
                dt = t - delay
                env = min(1.0, dt / 0.008) * math.exp(-dt * 5.2)
                val += math.sin(2 * math.pi * f * dt) * env * amp
        out.append(val * 0.38)
    return out


SFX_GENERATORS = {
    "card_enter": gen_card_enter,
    "select_tap": gen_select_tap,
    "transition_soft": gen_transition_soft,
    "doc_whoosh": gen_doc_whoosh,
    "confirm_chime": gen_confirm_chime,
}


def read_wav_mono_float(path: Path) -> tuple[list[float], int]:
    with wave.open(str(path), "rb") as w:
        ch = w.getnchannels()
        sw = w.getsampwidth()
        sr = w.getframerate()
        nf = w.getnframes()
        raw = w.readframes(nf)
    if sw != 2:
        raise ValueError(f"Expected 16-bit PCM WAV, got {sw * 8}-bit: {path}")
    ints = struct.unpack(f"<{nf * ch}h", raw)
    if ch == 1:
        return [x / 32768.0 for x in ints], sr
    mono = [0.5 * (ints[2 * i] + ints[2 * i + 1]) / 32768.0 for i in range(nf)]
    return mono, sr


def write_stereo_wav(path: Path, left: list[float], right: list[float], sr: int = SR) -> tuple[float, float]:
    path.parent.mkdir(parents=True, exist_ok=True)
    n = len(left)
    interleaved = []
    peak = 0.0
    sq_sum = 0.0
    for i in range(n):
        l = max(-0.98, min(0.98, left[i]))
        r = max(-0.98, min(0.98, right[i]))
        peak = max(peak, abs(l), abs(r))
        sq_sum += l * l + r * r
        interleaved.append(int(round(l * 32767.0)))
        interleaved.append(int(round(r * 32767.0)))
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(struct.pack(f"<{len(interleaved)}h", *interleaved))
    rms = math.sqrt(sq_sum / (2 * n)) if n else 0.0
    peak_db = 20.0 * math.log10(peak) if peak > 0 else -120.0
    rms_db = 20.0 * math.log10(rms) if rms > 0 else -120.0
    return peak_db, rms_db


def main() -> int:
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    duration = float(manifest["video"]["duration_sec"])
    total_samples = int(round(duration * SR))

    vo_path = PROJECT_ROOT / manifest["audio"]["vo_path"]
    bgm_path = PROJECT_ROOT / manifest["audio"]["bgm_path"]
    sfx_path = PROJECT_ROOT / manifest["audio"]["sfx_path"]
    mix_path = PROJECT_ROOT / manifest["audio"]["mix_path"]

    if not vo_path.is_file():
        raise FileNotFoundError(f"Verified VO missing: {vo_path}")

    vo_mono, vo_sr = read_wav_mono_float(vo_path)
    if vo_sr != SR:
        raise ValueError(f"Expected 48 kHz VO, got {vo_sr} Hz")

    # 1) Synthesize procedural SFX stem aligned strictly to canonical manifest timestamps
    sfx_l = [0.0] * total_samples
    sfx_r = [0.0] * total_samples
    cached_sfx = {name: fn(SR) for name, fn in SFX_GENERATORS.items()}

    cue_count = 0
    for scene in manifest["scenes"]:
        for cue in scene.get("sfx_cues", []):
            ctype = cue["type"]
            if ctype not in cached_sfx:
                continue
            start_idx = int(round(float(cue["t"]) * SR))
            gain = float(cue.get("gain", 0.25))
            samples = cached_sfx[ctype]
            for i, s in enumerate(samples):
                pos = start_idx + i
                if 0 <= pos < total_samples:
                    sfx_l[pos] += s * gain
                    sfx_r[pos] += s * gain
            cue_count += 1

    sfx_peak, sfx_rms = write_stereo_wav(sfx_path, sfx_l, sfx_r, SR)

    # 2) Mix VO (exact natural timing, zero stretching) + subtle procedural SFX
    mix_l = list(sfx_l)
    mix_r = list(sfx_r)
    vo_len = min(len(vo_mono), total_samples)
    for i in range(vo_len):
        mix_l[i] += vo_mono[i]
        mix_r[i] += vo_mono[i]

    # Optional external BGM (only mixed if user provides audio/music/tutorial_bgm.wav)
    bgm_mixed = False
    if bgm_path.is_file():
        bgm_mono, bgm_sr = read_wav_mono_float(bgm_path)
        if bgm_sr == SR:
            fade_in = int(SR * 2.0)
            fade_out = int(SR * 2.5)
            bgm_len = len(bgm_mono)
            for i in range(total_samples):
                s = bgm_mono[i % bgm_len]
                # Smooth fade in/out + gentle ducking (-16 dB) under VO
                env = 1.0
                if i < fade_in:
                    env *= i / fade_in
                if i > total_samples - fade_out:
                    env *= max(0.0, (total_samples - i) / fade_out)
                vo_active = i < vo_len and abs(vo_mono[i]) > 0.015
                duck = 0.14 if vo_active else 0.24
                mix_l[i] += s * env * duck
                mix_r[i] += s * env * duck
            bgm_mixed = True

    mix_peak, mix_rms = write_stereo_wav(mix_path, mix_l, mix_r, SR)

    # Update manifest audio status honestly
    manifest["audio"]["sfx_status"] = f"VERIFIED_PROCEDURAL ({cue_count} cues)"
    manifest["audio"]["bgm_status"] = "VERIFIED_MIXED" if bgm_mixed else "MISSING_AWAITING_EXTERNAL_FILE"
    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")

    report = {
        "vo_path": str(vo_path),
        "vo_duration_sec": round(len(vo_mono) / SR, 2),
        "sfx_path": str(sfx_path),
        "sfx_cues_synthesized": cue_count,
        "sfx_peak_db": round(sfx_peak, 2),
        "bgm_present_and_mixed": bgm_mixed,
        "mix_path": str(mix_path),
        "mix_duration_sec": round(total_samples / SR, 2),
        "mix_peak_db": round(mix_peak, 2),
        "mix_rms_db": round(mix_rms, 2),
    }
    print(json.dumps(report, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
