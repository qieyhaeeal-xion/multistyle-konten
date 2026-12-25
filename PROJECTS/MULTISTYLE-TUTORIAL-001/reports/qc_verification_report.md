# QC & Export Verification Report — `MULTISTYLE-TUTORIAL-001` (Final Audio-Locked)

**Project ID:** `MULTISTYLE-TUTORIAL-001`  
**Master Prompt:** MCD v1.7  
**Route:** Google Antigravity  
**Style Binding:** `STYLE-002` v1.0 (`PARTIAL` adaptation — characterless dark-slate UI tutorial per approved Style Binding Record)  
**Final Verification Date:** `2026-12-25`

---

## 1. Workspace & Generated Artifacts

All work is isolated under `PROJECTS/MULTISTYLE-TUTORIAL-001/`. Zero modifications were made to `MASTER_PROMPTS/`, `STYLE_LIBRARY/`, or `STYLE_DRAFTS/`.

| Category | Path | Status |
|---|---|---|
| Source animation | `PROJECTS/MULTISTYLE-TUTORIAL-001/src/index.html`, `styles.css`, `assets.js`, `timeline_engine.js` | Created & Verified |
| Canonical manifest | `PROJECTS/MULTISTYLE-TUTORIAL-001/timeline/sync_manifest.json` | Verified & Audio-Locked |
| Audio VO (canonical) | `PROJECTS/MULTISTYLE-TUTORIAL-001/audio/vo/tutorial_vo_id.wav` | Preserved & Verified (`90.97s`, 48 kHz mono) |
| Audio BGM (original) | `PROJECTS/MULTISTYLE-TUTORIAL-001/audio/music/raw_upload/Clarity Code.mp3` | Preserved Untouched (`182.86s`, 48 kHz stereo) |
| Audio BGM (edited) | `PROJECTS/MULTISTYLE-TUTORIAL-001/audio/music/tutorial_bgm.wav` | Verified (`92.00s`, 48 kHz stereo, 3s equal-power crossfade into track's natural outro) |
| Procedural SFX | `PROJECTS/MULTISTYLE-TUTORIAL-001/audio/sfx/procedural_sfx.wav` | Verified (`31` cues, Peak `-20.36 dBFS`) |
| Mixed Master Audio | `PROJECTS/MULTISTYLE-TUTORIAL-001/audio/mix/tutorial_mix_vo_sfx.wav` | Verified (`92.00s`, 48 kHz stereo, VO + SFX + smooth RMS-ducked BGM) |
| Scripts | `scripts/verify_qc.py`, `scripts/build_audio_mix.py`, `scripts/render_video.py`, `scripts/remux_audio.py` | Created & Executed |
| Preview Evidence | `previews/contact_sheet_m2.jpg`, `previews/export_decoded_verify_sheet.jpg`, `previews/*.png` | Captured & Visually Inspected |
| Final Encoded Export | `PROJECTS/MULTISTYLE-TUTORIAL-001/exports/MULTISTYLE-TUTORIAL-001.mp4` | **VERIFIED FINAL (`18.80 MB`)** |

---

## 2. Verified Toolchain & Versions (No Unauthorized Installs)

- **Python:** `3.12.16`
- **Playwright:** `1.65.2` (preinstalled) + **Chromium** `/opt/ms-playwright/chromium-1255/chrome-linux64/chrome`
- **PyAV:** `19.0.2` (preinstalled) with verified `libx264` (H.264) and `aac` encoders
- **Pillow:** `13.0.0` (preinstalled)
- **System Fonts (offline):** `Liberation Sans`, `DejaVu Sans`, `Liberation Mono`, `DejaVu Sans Mono`
- **Style Profile Verified:** `STYLE_LIBRARY/PAKET_STYLE-002_Animasi-Lirik-Lagu-UI-Kartu-2.5D-Tipografi-Kinetik/STYLE_PROFILE.md` (`style_id: STYLE-002`, `style_version: "1.0"`)
- **External Dependencies Installed:** `0`

---

## 3. Measured Final Export Properties (`MULTISTYLE-TUTORIAL-001.mp4`)

| Property | Measured Value | Target | Status |
|---|---|---|---|
| Container | MP4 (`+faststart`) | MP4 | PASS |
| File Size | `19,713,257 bytes` (`18.80 MB`) | — | MEASURED |
| Video Codec | `h264` (`libx264`, High, `crf=18`, stream-copied losslessly on remux) | H.264 | PASS |
| Pixel Format | `yuv420p` | Broadcast compatible | PASS |
| Resolution | `1920 × 1080` | `1920 × 1080` | PASS |
| Frame Rate | `30.000 FPS` (`2,760` frames exact) | `30 FPS` | PASS |
| Duration | `92.000s` (`90.97s` natural VO + `1.03s` hold) | ~90s (max 120s) | PASS |
| Audio Codec | `aac` (`48000 Hz`, `2` channels stereo, 192 kbps) | AAC | PASS |
| Master Mix Levels | Peak `-1.58 dBFS` · RMS `-19.34 dBFS` · Ducked BGM RMS `-34.95 dBFS` · SFX Peak `-20.36 dBFS` | Priority 1 VO > 2 SFX > 3 BGM | PASS |

---

## 4. Quality Control Checklist

### Passed Checks
- [x] **All 7 scenes (`SC-01`–`SC-07`), 8 beats (`B-01`–`B-08`), and 10 stable assets (`AS-01`–`AS-10`) implemented and verified.**
- [x] **Approved Indonesian narration preserved verbatim** (`tutorial_vo_id.wav` `90.97s`, zero stretching/paraphrasing).
- [x] **Instrumental BGM verified (`Clarity Code.mp3` → `tutorial_bgm.wav`):** Inspected full 182.86s arrangement before editing; 100% instrumental (no vocals); edited cleanly with 3.0s equal-power crossfade (`78.5s–81.5s`) into the track's own ambient Rhodes outro (`168.5s–182.0s`) for a seamless natural resolution at `92.00s`. Original source preserved untouched.
- [x] **Broadcast mixing hierarchy verified via full playback inspection:** Narration dominant (`-19.43 dBFS`), procedural SFX subtle and clear (`-20.36 dBFS` peak), stereo BGM smoothly ducked via RMS envelope follower (`-34.95 dBFS`, ~15.5 dB below speech) with gentle fade-in (`1.6s`) and outro fade (`2.5s`), zero clipping or consonant masking.
- [x] **2.5D perspective, depth, typography, and non-overlapping transitions verified** (zero console/page errors, zero viewport clipping, deterministic seek SHA-256 `6ec258793a4dd844`).
- [x] **Final remuxed MP4 inspected directly across full 92.00s playback** (`exports/MULTISTYLE-TUTORIAL-001.mp4`) — audio-visual sync, BGM ducking, SFX cues, and musical ending confirmed.

### Failed Checks
- None.

### Unverified / N/A Items
- **External Captions / SRT:** `N/A` — `STYLE-002` uses diegetic UI typography inside cards; no external `.srt` requested or invented.
- **Lyria 4 API (`scripts/music_lyria.py`):** Configured in `.env.example` / `.env` for future Paid Tier use; skipped for this build because current API key is Free Tier (HTTP 429 limit 0) and user supplied `Clarity Code.mp3`.
