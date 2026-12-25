---
document_id: STYLE_UL_001_CHANGELOG_v1.1
target_style: "STYLE-UL-001 — Editorial Kinetic Motion Graphics"
baseline_version: "1.0-draft (STYLE_UL_001_DRAFT.md — preserved unmodified)"
revised_version: "1.1-draft (STYLE_UL_001_DRAFT_v1.1.md)"
status: "DRAFT — PENDING USER APPROVAL"
implementation_status: "UNTESTED"
production_readiness: "PENDING POC VALIDATION"
---

# STYLE-UL-001 CHANGELOG — v1.0-draft → v1.1-draft

## 01 — Summary of Targeted Refinements (`SR01`–`SR07`)

| ID | Refinement Focus | What Changed in `v1.1-draft` | Affected Sections / Rules |
|---|---|---|---|
| **SR01** | **Dynamic Text Attachment** | Added bounding-box-derived attachment requirement (`AttachedTextAnchor`) so `#E8BC48` highlight bars, underlines, pill labels, annotation connectors, and emphasis circles derive position/dimensions from actual text bounds and inherit parent transforms (L→R sweeps, label slides, underline draws, synchronized emphasis). | Application Contract, Module 01 (`CORE-03`), Module 06.2, Module 12, Module 14 (`CORE-03`), Module 15, Module 16 (`QC-02`, `QC-04`, `QC-05`) |
| **SR02** | **Organic Graphic Motion** | Defined controlled, deterministic motion behaviors for graphic elements (`?` bounce + damped wiggle, `stroke-dashoffset` arrow growth + arrowhead settle, icon anticipation/settle, `±3°–8°` rotational accents, highlight expansion, symbol-to-diagram transforms) with explicit restraint against excessive bounce, random jitter, or endless decorative loops. | Module 01 (`CORE-06`), Module 06.1, Module 12.1, Module 14 (`CORE-06`), Module 15, Module 16 (`QC-07`) |
| **SR03** | **Typography Stability** | Mandated pre-allocated/measured text geometry across all 6 reveal modes (`word`, `line`, `clip-mask`, `typewriter`, `keyword emphasis`, `intentional layout transformation`) and formally separated intentional animated reflow from accidental wrapping, overlap, clipping, or baseline shifts. | Module 01 (`CORE-02`), Module 09.2, Module 12.1, Module 14 (`CORE-02`), Module 15, Module 16 (`QC-03`) |
| **SR04** | **Dynamic Composition** | Expanded continuous intra-beat evolution rules (virtual 2D camera travel, focus shifting, prior-clause dimming, repositioning, text-to-diagram morphs, persistent anchors, alternating hierarchy) while banning fixed text/graphic/character ratios and repetitive slideshow cuts. | Application Contract §2, Module 01 (`CORE-07`), Module 05.2, Module 07, Module 14 (`CORE-07`, `ADAPT-01`), Module 15 |
| **SR05** | **Visual Interaction** | Added explicit lightweight character-text-object interaction patterns (thinking stickman reacting to `?` bounce, pointing toward highlighted keywords, following sliding attached labels, highlight expansion synced to narrative cue, smartphone transforming into explanatory diagram) without requiring heavy acting. | Module 01 (`CORE-05`), Module 03.2, Module 12.1, Module 14 (`CORE-05`), Module 16 (`QC-08`) |
| **SR06** | **Mobile Readability & Safe Framing** | Replaced v1.0's `x: 80–960, y: 220–1520` box with Unseen Logic's conservative provisional `1080×1920` safe bounds (`Left: 80 px`, `Right: 860 px`, `Top: 240 px`, `Bottom: 1560 px`) for full moving bounds of critical content (allowing intentional peripheral decorative elements), added disclaimer that bounds are internal/provisional, and flagged `24–32 px` supporting labels for mandatory PoC mobile-scale readability validation (raising provisional target to `28–36 px`). | Module 01 (`CORE-08`), Module 05.1, Module 09.3, Module 14 (`CORE-08`, `ADAPT-04`), Module 15, Module 16 (`QC-06`, `QC-10`) |
| **SR07** | **Adaptive Motion Timing** | Removed v1.0 §17.4's rigid frame constants (`FAST_POP = 7 frames`, etc.); replaced with semantic/VO/audio-driven adaptive timing preserving the 6-phase envelope (*Anticipation → Reveal → Emphasis → Settling → Intentional Stillness → Visual Continuity*) on Remotion's deterministic `frameIndex / fps` clock. | Module 06.3, Module 08, Module 10, Module 12.1, Module 14 (`ADAPT-02`), Module 16 (`QC-09`) |

---

## 02 — Resolved Module 17.3 Open Questions

1. **Drafting Grid (`OPT-02` / `ADAPT-03`):** Optional, **disabled by default**, maximum suggested opacity **`5%`**.
2. **Typography Weights (`CORE-02`, Module 09.1):** **Hanken Grotesk `500`** locked for primary explanatory text and **`800`** for strong emphasis; weights **`400–700`** remain available where appropriate.
3. **Stickman & `#E8BC48` Interaction (`CORE-05`, Module 03.2):** Interaction with yellow accent elements is **permitted when visually meaningful**.
4. **Procedural SFX (`OPT-03` / `ADAPT-05`, Module 10):** **Permitted selectively**; not mandatory.
5. **Style Library Promotion:** Allowed **only after explicit user approval and successful PoC validation**.

---

## 03 — Quality Gate & Contract Updates

- **Production Efficiency Contract:** Added explicit contract rule prioritizing shared text-attachment and minimal SVG transforms while prohibiting unnecessary 3D, physics engines, heavy raster effects, and universal animation framework over-engineering.
- **Expanded QC Matrix (`QC-01`–`QC-12`):** Refined from 8 to 12 observable gates covering text attachment accuracy, typography stability, highlight alignment, label readability, safe framing (`80–860 × 240–1560`), motion continuity, character consistency, semantic sync, mobile phone-scale readability, rendering determinism, visual restraint, and regression/export verification. All implementation-dependent gates remain explicitly **`UNVERIFIED`**.

---

## 04 — Preserved Elements & Remaining Limitations

- **Preserved Unmodified:** [STYLE_UL_001_DRAFT.md](STYLE_UL_001_DRAFT.md) (`v1.0-draft`), [REF_A_STYLE_ANALYSIS.md](REF_A_STYLE_ANALYSIS.md), [REF_B_STYLE_ANALYSIS.md](REF_B_STYLE_ANALYSIS.md), [DUAL_REFERENCE_COMPARISON.md](DUAL_REFERENCE_COMPARISON.md), `ANIMATION_PRODUCTION/STYLE_LIBRARY/`, `UL-EXP-001/`, and `MCD/MVCD`.
- **Remaining Limitations:**
  1. Profile remains **`DRAFT — PENDING USER APPROVAL`**, **`UNTESTED`**, and **`PENDING POC VALIDATION`**.
  2. Reference authoring software, pre-compression hex values, exact original font files, and isolated audio stems remain **`[UNVERIFIED]`**.
  3. Minimum comfortable mobile label size (`24–32 px` vs. `28–36 px`) and Chromium bounding-box measurement determinism across Remotion renders require actual PoC verification (`QC-02`, `QC-10`, `QC-11`).
