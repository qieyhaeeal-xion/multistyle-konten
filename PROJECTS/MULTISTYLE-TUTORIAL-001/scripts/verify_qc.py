#!/usr/bin/env python3
"""M2 / M5 Browser QC & Representative Frame Verification for MULTISTYLE-TUTORIAL-001."""

from __future__ import annotations

import hashlib
import json
import time
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

PROJECT_ROOT = Path(__file__).resolve().parent.parent
SRC_HTML = PROJECT_ROOT / "src" / "index.html"
PREVIEWS_DIR = PROJECT_ROOT / "previews"
PREVIEWS_DIR.mkdir(parents=True, exist_ok=True)

CHECKPOINTS = [
    ("sc01_title", 3.2),
    ("sc01_connected", 12.5),
    ("tr_sc01_to_sc02", 14.05),
    ("sc02_pemula", 20.0),
    ("sc02_pro", 23.2),
    ("sc03_library_selected", 34.5),
    ("sc04_mcd_locked", 46.8),
    ("sc05_planning_doc", 63.0),
    ("tr_sc05_to_sc06_handoff", 64.70),
    ("sc06_antigravity_build", 74.8),
    ("sc07_qc_ready", 84.8),
    ("sc07_finale_hold", 89.8),
]


def main() -> int:
    console_errors: list[str] = []
    page_errors: list[str] = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
        page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
        page.on("pageerror", lambda err: page_errors.append(str(err)))

        page.goto(SRC_HTML.as_uri(), wait_until="load")

        # 1) Deterministic seek check: 20.0s -> 55.0s -> 20.0s must be byte-identical
        page.evaluate("window.renderAtTime(20.0)")
        shot_a = page.screenshot(type="png")
        page.evaluate("window.renderAtTime(55.0)")
        _ = page.screenshot(type="png")
        page.evaluate("window.renderAtTime(20.0)")
        shot_b = page.screenshot(type="png")

        hash_a = hashlib.sha256(shot_a).hexdigest()
        hash_b = hashlib.sha256(shot_b).hexdigest()
        deterministic_ok = hash_a == hash_b

        # 2) Capture representative checkpoints and benchmark screenshot speed
        saved_paths: list[tuple[str, float, Path]] = []
        t0 = time.perf_counter()
        for name, ts in CHECKPOINTS:
            page.evaluate(f"window.renderAtTime({ts})")
            out = PREVIEWS_DIR / f"{name}.png"
            page.screenshot(path=str(out), type="png")
            saved_paths.append((name, ts, out))
        elapsed = time.perf_counter() - t0
        ms_per_frame = (elapsed / len(CHECKPOINTS)) * 1000.0

        # 3) Check for text overflow/clipping outside 1920x1080 safe viewport
        overflow_report = page.evaluate("""() => {
            const issues = [];
            const vf = document.getElementById('viewport-frame').getBoundingClientRect();
            const testTimes = [12.5, 20.0, 34.5, 46.8, 63.0, 74.8, 84.8, 89.8];
            for (const ts of testTimes) {
                window.renderAtTime(ts);
                const cards = document.querySelectorAll('.ui-card, .scene-title');
                for (const el of cards) {
                    const style = getComputedStyle(el);
                    if (parseFloat(style.opacity) < 0.2) continue;
                    const layer = el.closest('.scene-layer');
                    if (layer && parseFloat(getComputedStyle(layer).opacity) < 0.2) continue;
                    const r = el.getBoundingClientRect();
                    if (r.width === 0 || r.height === 0) continue;
                    if (r.left < -10 || r.top < -10 || r.right > vf.width + 10 || r.bottom > vf.height + 10) {
                        issues.push({ ts, id: el.id || el.className, rect: [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)] });
                    }
                }
            }
            return issues;
        }""")

        browser.close()

    # Build 4x3 contact sheet for fast visual audit
    cols, rows = 4, 3
    tw, th = 480, 270
    sheet = Image.new("RGB", (cols * tw, rows * th), (9, 13, 20))
    for idx, (_name, _ts, path) in enumerate(saved_paths[: cols * rows]):
        im = Image.open(path).convert("RGB").resize((tw, th), Image.Resampling.LANCZOS)
        sheet.paste(im, ((idx % cols) * tw, (idx // cols) * th))
    sheet_path = PREVIEWS_DIR / "contact_sheet_m2.jpg"
    sheet.save(sheet_path, quality=92)

    summary = {
        "deterministic_seek_pass": deterministic_ok,
        "sha256_pass1": hash_a[:16],
        "sha256_pass2": hash_b[:16],
        "console_errors": console_errors,
        "page_errors": page_errors,
        "viewport_overflow_issues": overflow_report,
        "avg_png_capture_ms": round(ms_per_frame, 1),
        "contact_sheet": str(sheet_path),
    }
    print(json.dumps(summary, indent=2))
    return 0 if (deterministic_ok and not console_errors and not page_errors) else 1


if __name__ == "__main__":
    raise SystemExit(main())
