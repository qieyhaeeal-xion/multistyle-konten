#!/usr/bin/env python3
"""Generate WAV voiceover using Google AI Studio Gemini 3.8 Flash TTS (REST v1beta).

Zero external dependencies (Python 3 standard library only).
Loads GEMINI_API_KEY, GEMINI_TTS_MODEL, GEMINI_TTS_VOICE, and GEMINI_TTS_STYLE
from .env automatically.
"""

from __future__ import annotations

import argparse
import base64
import json
import os
import sys
import urllib.error
import urllib.request
import wave
from pathlib import Path

API_URL = "https://generativelanguage.googleapis.com/v1beta/interactions"
PLACEHOLDER_KEY = "PASTE_API_KEY_GOOGLE_AI_STUDIO_DI_SINI"


def load_dotenv(env_path: Path) -> None:
    """Load key=value pairs from a .env file into os.environ (without overwriting existing vars)."""
    if not env_path.is_file():
        return
    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = value


def find_env_file() -> Path:
    """Look for .env in current directory first, then repo root."""
    cwd_env = Path.cwd() / ".env"
    if cwd_env.is_file():
        return cwd_env
    repo_env = Path(__file__).resolve().parent.parent / ".env"
    return repo_env


def synthesize_tts(
    *,
    api_key: str,
    text: str,
    model: str,
    voice: str,
    style: str,
) -> tuple[bytes, str]:
    """Call Gemini 3.8 TTS v1beta Interactions API and return (audio_bytes, mime_type)."""
    annotation: dict[str, str] = {"type": "speech_metadata"}
    if style.strip():
        annotation["style"] = style.strip()

    payload = {
        "model": model,
        "input": [
            {
                "type": "user_input",
                "content": [
                    {
                        "type": "text",
                        "text": text,
                        "annotations": [annotation],
                    }
                ],
            }
        ],
        "response_format": {"type": "audio"},
        "generation_config": {
            "speech_config": [
                {"voice": voice},
            ]
        },
    }

    req = urllib.request.Request(
        API_URL,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": api_key,
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=180) as resp:
            body = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        err_body = exc.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"HTTP {exc.code} dari Gemini API:\n{err_body}") from exc
    except urllib.error.URLError as exc:
        raise RuntimeError(f"Gagal terhubung ke Gemini API: {exc}") from exc

    # Extract last audio block from steps[].content[] (or outputs[] fallback)
    audio_b64: str | None = None
    mime_type = "audio/wav"

    for step in body.get("steps", []):
        if step.get("type") != "model_output":
            continue
        for item in step.get("content", []):
            if item.get("type") == "audio" and item.get("data"):
                audio_b64 = item["data"]
                mime_type = item.get("mime_type", mime_type)

    if not audio_b64:
        for item in body.get("outputs", []):
            if item.get("type") == "audio" and item.get("data"):
                audio_b64 = item["data"]
                mime_type = item.get("mime_type", mime_type)

    if not audio_b64:
        raise RuntimeError(
            "Response tidak mengandung blok audio. Detail response:\n"
            + json.dumps(body, indent=2, ensure_ascii=False)[:1500]
        )

    return base64.b64decode(audio_b64), mime_type


def write_wav(out_path: Path, audio_bytes: bytes, mime_type: str) -> None:
    """Write WAV bytes directly (Gemini 3.8 unary default) or wrap raw L16 PCM if returned."""
    out_path.parent.mkdir(parents=True, exist_ok=True)
    if audio_bytes.startswith(b"RIFF"):
        out_path.write_bytes(audio_bytes)
        return

    # Defensive fallback if raw PCM (audio/l16) is ever returned
    if "l16" in mime_type.lower() or "pcm" in mime_type.lower():
        with wave.open(str(out_path), "wb") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(24000)
            wf.writeframes(audio_bytes)
        return

    out_path.write_bytes(audio_bytes)


def main() -> int:
    load_dotenv(find_env_file())

    parser = argparse.ArgumentParser(
        description="Generate WAV audio via Google AI Studio Gemini 3.8 Flash TTS."
    )
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--text", help="Teks langsung yang akan dibacakan.")
    group.add_argument("--text-file", type=Path, help="Path ke file .txt berisi naskah.")
    parser.add_argument(
        "--out",
        type=Path,
        default=Path("tts_output/voiceover.wav"),
        help="Path file output .wav (default: tts_output/voiceover.wav).",
    )
    parser.add_argument(
        "--model",
        default=os.environ.get("GEMINI_TTS_MODEL", "gemini-3.8-flash-tts"),
        help="Model TTS (default dari .env: gemini-3.8-flash-tts).",
    )
    parser.add_argument(
        "--voice",
        default=os.environ.get("GEMINI_TTS_VOICE", "Riko"),
        help="Nama voice (default dari .env: Riko).",
    )
    parser.add_argument(
        "--style",
        default=os.environ.get(
            "GEMINI_TTS_STYLE",
            "clear, calm, confident tutorial narrator in natural Indonesian",
        ),
        help="Arahan gaya bicara (masuk ke speech_metadata.style).",
    )
    args = parser.parse_args()

    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key or api_key == PLACEHOLDER_KEY:
        print(
            "Error: GEMINI_API_KEY belum diisi. Edit file .env dan masukkan API key Google AI Studio kamu.",
            file=sys.stderr,
        )
        return 1

    text = args.text if args.text is not None else args.text_file.read_text(encoding="utf-8").strip()
    if not text:
        print("Error: Naskah teks kosong.", file=sys.stderr)
        return 1

    print(f"Generating TTS | model={args.model} | voice={args.voice} ...")
    audio_bytes, mime_type = synthesize_tts(
        api_key=api_key,
        text=text,
        model=args.model,
        voice=args.voice,
        style=args.style,
    )
    write_wav(args.out, audio_bytes, mime_type)
    print(f"Selesai! Audio tersimpan di: {args.out} ({len(audio_bytes):,} bytes, {mime_type})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
