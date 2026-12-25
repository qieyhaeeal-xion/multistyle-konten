#!/usr/bin/env python3
"""Generate instrumental background music using Google AI Studio Lyria 4 (REST v1beta).

Zero external dependencies (Python 3 standard library only).
Loads GEMINI_API_KEY, GEMINI_MUSIC_MODEL, and GEMINI_MUSIC_MIME_TYPE from .env.
"""

from __future__ import annotations

import argparse
import base64
import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

API_URL = "https://generativelanguage.googleapis.com/v1beta/interactions"
API_REVISION = "2026-05-20"
PLACEHOLDER_KEY = "PASTE_API_KEY_GOOGLE_AI_STUDIO_DI_SINI"


def load_dotenv(env_path: Path) -> None:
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
    cwd_env = Path.cwd() / ".env"
    if cwd_env.is_file():
        return cwd_env
    return Path(__file__).resolve().parent.parent / ".env"


def generate_music(
    *,
    api_key: str,
    prompt: str,
    model: str,
    mime_type: str,
) -> tuple[bytes, str, str]:
    """Call Lyria v1beta Interactions API and return (audio_bytes, mime_type, plan_text)."""
    payload: dict = {
        "model": model,
        "input": prompt,
    }
    if mime_type:
        payload["response_format"] = {
            "type": "audio",
            "mime_type": mime_type,
        }

    req = urllib.request.Request(
        API_URL,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "Api-Revision": API_REVISION,
            "x-goog-api-key": api_key,
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=300) as resp:
            body = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        err_body = exc.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"HTTP {exc.code} dari Lyria API:\n{err_body}") from exc
    except urllib.error.URLError as exc:
        raise RuntimeError(f"Gagal terhubung ke Lyria API: {exc}") from exc

    audio_b64: str | None = None
    out_mime = mime_type or "audio/mpeg"
    text_blocks: list[str] = []

    for step in body.get("steps", []):
        if step.get("type") != "model_output":
            continue
        for item in step.get("content", []):
            if item.get("type") == "audio" and item.get("data"):
                audio_b64 = item["data"]
                out_mime = item.get("mime_type", out_mime)
            elif item.get("type") == "text" and item.get("text"):
                text_blocks.append(item["text"])

    if not audio_b64:
        for item in body.get("outputs", []):
            if item.get("type") == "audio" and item.get("data"):
                audio_b64 = item["data"]
                out_mime = item.get("mime_type", out_mime)
            elif item.get("type") == "text" and item.get("text"):
                text_blocks.append(item["text"])

    if not audio_b64:
        raise RuntimeError(
            "Response Lyria tidak mengandung blok audio. Detail:\n"
            + json.dumps(body, indent=2, ensure_ascii=False)[:1500]
        )

    return base64.b64decode(audio_b64), out_mime, "\n".join(text_blocks).strip()


def main() -> int:
    load_dotenv(find_env_file())

    parser = argparse.ArgumentParser(
        description="Generate instrumental music via Google AI Studio Lyria 4."
    )
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--prompt", help="Prompt musik langsung.")
    group.add_argument("--prompt-file", type=Path, help="Path file .txt berisi prompt musik.")
    parser.add_argument(
        "--out",
        type=Path,
        default=Path("PROJECTS/MULTISTYLE-TUTORIAL-001/audio/music/tutorial_bgm_raw.wav"),
        help="Path output file audio.",
    )
    parser.add_argument(
        "--model",
        default=os.environ.get("GEMINI_MUSIC_MODEL", "lyria-4"),
        help="Model Lyria (default dari .env: lyria-4).",
    )
    parser.add_argument(
        "--mime-type",
        default=os.environ.get("GEMINI_MUSIC_MIME_TYPE", "audio/wav"),
        help="Format output (default dari .env: audio/wav).",
    )
    args = parser.parse_args()

    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key or api_key == PLACEHOLDER_KEY:
        print("Error: GEMINI_API_KEY belum diisi di .env.", file=sys.stderr)
        return 1

    prompt = args.prompt if args.prompt is not None else args.prompt_file.read_text(encoding="utf-8").strip()
    if not prompt:
        print("Error: Prompt musik kosong.", file=sys.stderr)
        return 1

    print(f"Generating BGM | model={args.model} | format={args.mime_type} ...", flush=True)
    audio_bytes, out_mime, plan_text = generate_music(
        api_key=api_key,
        prompt=prompt,
        model=args.model,
        mime_type=args.mime_type,
    )
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_bytes(audio_bytes)
    print(f"Selesai! Audio tersimpan di: {args.out} ({len(audio_bytes):,} bytes, {out_mime})")
    if plan_text:
        plan_path = args.out.with_suffix(".plan.txt")
        plan_path.write_text(plan_text + "\n", encoding="utf-8")
        print(f"Song plan tersimpan di: {plan_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
