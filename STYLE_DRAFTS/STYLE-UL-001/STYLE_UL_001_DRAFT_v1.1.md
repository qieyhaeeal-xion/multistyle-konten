---
style_id: STYLE-UL-001
style_name: "Editorial Kinetic Motion Graphics"
style_version: "1.1-draft"
status: "DRAFT — PENDING USER APPROVAL"
implementation_status: "UNTESTED"
production_readiness: "PENDING POC VALIDATION"
reference_sources:
  - "REF-A: Burzaev_studio_pindown.io_1796446539.mp4"
  - "REF-B: aleait_solutions_pindown.io_1796446484.mp4"
target_channel: "Unseen Logic (Modern Human Behavior & Invisible Systems)"
production_medium: "2D Procedural Vector Editorial Motion Graphics + Kinetic Typography + Expressive Line-Art Stickman Accent (React + SVG + Remotion + FFmpeg)"
analysis_status: "complete_for_source_streams"
mcd_compatibility: "MCD v1.7 — Style-Aware & Platform-Adaptive"
revision_basis: "Targeted v1.1 revision of STYLE_UL_001_DRAFT.md (v1.0-draft) integrating SR01–SR07 refinements, resolved Module 17.3 decisions, and expanded QC gates"
---

# STYLE PROFILE DRAFT v1.1: Editorial Kinetic Motion Graphics (`STYLE-UL-001`)

> **Status:** **`DRAFT — PENDING USER APPROVAL`** | **Implementation Status:** **`UNTESTED`** | **Production Readiness:** **`PENDING POC VALIDATION`**
> **Core Principle:** *Analyze once. Create many.*
> `STYLE-UL-001` synthesizes REF-A's pure `#FFFFFF` editorial clarity, spatial camera continuity, and refined kinetic typography (`E-A04`–`E-A12`) with REF-B's structured split-zone explanatory diagrams, attached labels, and sweeping highlighter mechanics (`E-B05`–`E-B17`), re-engineered onto Unseen Logic's deterministic, lightweight **React + SVG + Remotion + FFmpeg** stack with **Hanken Grotesk**, **`#FFFFFF` / `#171717` / `#808080` / `#E8BC48`**, and an original expressive **line-art stickman accent**.

---

## Application Contract — v1.1-draft (Read Before Using)

1. **Content Autonomy & Precedence:**
   - **First:** User-approved educational topic, factual accuracy, originality, and YouTube Shorts (`9:16`, `1080×1920`, `30 fps`) platform constraints.
   - **Second:** Applicable **STYLE CORE** rules (`CORE-01`–`CORE-09`).
   - **Third:** **STYLE ADAPTIVE** rules (`ADAPT-01`–`ADAPT-05`), tuning pacing, layout dominance, diagram type, accent density, and stickman involvement to the topic.
   - **Never a Mandate:** **CONTENT SPECIFIC** elements (`CONTENT-01`–`CONTENT-04`) from REF-A and REF-B are strictly excluded.
   - **Purpose-Driven Only:** **OPTIONAL TECHNIQUES** (`OPT-01`–`OPT-04`) apply only when motivated by the narrative.
2. **Proportional Flexibility (No Fixed Media Ratios):**
   - Do **not** impose fixed percentages or quotas between kinetic typography, motion-graphic diagrams, and character appearances. Visual dominance adapts dynamically to what the specific concept communicates clearest.
   - Never force stickman motion in every beat; characterless diagram/typographic beats and calm holds are valid.
3. **Production Efficiency Contract:**
   - Prioritize reusable motion primitives, deterministic frame-based math (`frameIndex / fps`), shared bounding-box text attachment, simple SVG transforms, minimal dependencies, and lightweight CPU rendering.
   - Avoid unnecessary 3D, complex physics simulations, heavy raster effects, redundant abstractions, or universal animation framework building.
4. **Scope & Approval Lock:**
   - `STYLE-UL-001` remains **`DRAFT — PENDING USER APPROVAL`**, **`UNTESTED`**, and **`PENDING POC VALIDATION`**. No existing `STYLE_LIBRARY/`, `UL-EXP-001`, or `MCD/MVCD` files were modified.

---

## Epistemic Labeling Convention

- **`[OBSERVED]`** — Directly verified in extracted frames, dense strips, `ffprobe` metadata, audio waveforms, PIL color sampling, or direct playback of REF-A (`E-A01`–`E-A13`) and REF-B (`E-B01`–`E-B20`).
- **`[INFERRED]`** — Plausibly deduced from visual/temporal mechanics in REF-A or REF-B (e.g., easing behavior, virtual camera rig, raster asset sourcing).
- **`[UNVERIFIED]`** — Cannot be established from compressed reference MP4s (e.g., exact original font files, authoring tools, separate audio stems) or has not yet been rendered/tested in `STYLE-UL-001`.
- **`[RECOMMENDED — v1.1]`** — Approved design, refinement (`SR01`–`SR07`), technical implementation, and validation rules for Unseen Logic.

---

## MODULE 01 — STYLE IDENTITY

### 1.1 Style Overview
- **Candidate Name `[RECOMMENDED]`:** *Editorial Kinetic Motion Graphics* — a crisp, high-contrast, white-canvas 2D vector motion system built to clarify **modern human behavior and invisible systems**.
- **Visual Grammar `[RECOMMENDED]`:** Motion graphics and **Hanken Grotesk kinetic typography** form the primary visual language, supported by **bounding-box-attached `#E8BC48` highlights/annotations**, **procedural SVG diagrams with dynamic labels**, and **expressive `#171717` line-art stickman accents** interacting meaningfully with text and objects.
- **Visual Density `[OBSERVED / RECOMMENDED]`:** Low-to-moderate (`55%–85%` uncluttered `#FFFFFF` negative space, synthesized from REF-A's `70–90%` `[E-A07–E-A12]` and REF-B's `45–60%` `[E-B05–E-B17]`). Every beat isolates **1 focal semantic idea** without clutter.
- **Viewer Experience `[RECOMMENDED]`:** Calm, intelligent, editorial, and continuously cohesive—avoiding sterile slide decks on one extreme and noisy glitch templates on the other.

### 1.2 Topic-Independent Recognition Criteria (`CORE-01`–`CORE-09`)
1. **Pure White Editorial Canvas (`CORE-01`):** `#FFFFFF` ground, `#171717` primary ink, `#808080` neutral secondary/dimmed ink; zero gray paper vignettes.
2. **Hanken Grotesk Kinetic Typography with Layout Stability (`CORE-02`, `SR03`):** Single-family typography (`500` primary / `800` emphasis, `400–700` available) with zero unintended mid-reveal wrapping, overlap, or baseline jitter.
3. **Bounding-Box-Derived `#E8BC48` Text Attachment (`CORE-03`, `SR01`):** Highlights, underlines, pill labels, annotation lines, and circles derive position/size from actual text bounds and track parent motion seamlessly.
4. **Graphic-Led Systemic Metaphors (`CORE-04`):** Clean procedural SVG diagrams (`1.5–3px` strokes) and attached labels (`1–3` words) without headline copy duplication.
5. **Expressive Line-Art Stickman Accent (`CORE-05`, `SR05`, Conditional):** Minimalist `#171717` stickman interacting reactively with typography, diagrams, and optional `#E8BC48` accents when human psychology is depicted.
6. **Organic Controlled Graphic Motion (`CORE-06`, `SR02`):** Purposeful anticipation, settling, arrow growth, question-mark bounce/wiggle, and symbol transformation without excessive bounce or random noise.
7. **Continuous Dynamic Composition (`CORE-07`, `SR04`):** Semantic beats evolve via virtual 2D camera travel, focus shifts, dimming, repositioning, and text-to-diagram morphs rather than flat slideshow cuts.
8. **Conservative Mobile Safe Framing (`CORE-08`, `SR06`):** Critical elements stay within internal `1080×1920` bounds (`x: 80–860`, `y: 240–1560`) with mobile-validated legibility.
9. **Deterministic Procedural Purity (`CORE-09`):** 100% React + SVG + Remotion + FFmpeg vector rendering; zero 3D, zero halftone cutouts, zero RGB chromatic split.

---

## MODULE 02 — VISUAL LANGUAGE

### 2.1 Color System `[RECOMMENDED]`
| Role | Hex | Usage Rule | Source Rationale |
|---|---|---|---|
| **Canvas Ground** | `#FFFFFF` | Pure white backdrop across all scenes. | Brand identity + REF-A (`E-A13`). |
| **Primary Ink** | `#171717` | Headlines, diagram strokes, stickman, primary icons, borders. | Brand identity + high contrast (`> 17:1`). |
| **Neutral Secondary / Dimmed Ink** | `#808080` | Dimmed prior clauses during focus shifts, muted annotations, optional `<= 5%` drafting grid. | REF-A focus-shift dimming (`E-A11`) + Unseen Logic spec. |
| **Soft Surface Tint (Optional)** | `#F5F5F5` | Minimal pill/card fill to separate overlapping diagram nodes cleanly. | Procedural replacement for REF-B paper cutouts (`E-B13`). |
| **Functional Accent (Optional)** | `#E8BC48` | Sweeping highlighter bars behind `#171717` ink, SVG circles/underlines/arrows, interactive accent cues (including meaningful stickman interaction). | Brand identity + refined warmth vs. REF-A (`E-A13`) & REF-B (`E-B20`). |

- **Contrast Guardrail `[RECOMMENDED]`:** Never place `#E8BC48` solo display text directly on `#FFFFFF` (preventing REF-A's low-contrast `"The"`/`"time."` defect `[E-A05]`). Pair `#E8BC48` *behind* `#171717` glyphs or as crisp vector strokes/badges.

### 2.2 Shape Language & Negative Space `[RECOMMENDED]`
- Crisp geometric vector primitives (`8–14px` pill/card radii), rounded-cap SVG strokes (`2px–3px`), and `55%–85%` open `#FFFFFF` negative space.

---

## MODULE 03 — CHARACTER & SUBJECT DESIGN

### 3.1 Primary Visual Actors `[RECOMMENDED]`
- **Motion graphics, diagrams, and kinetic typography** lead visual storytelling. Visual ratios between text, graphics, and character vary freely per topic—no fixed screen-time quota.

### 3.2 Original Expressive Line-Art Stickman & Visual Interaction (`SR05`) `[RECOMMENDED]`
- **Design Grammar:** `#171717` rounded-cap line stroke (`3px–4px` at `1080×1920`), unfilled circular head (`#FFFFFF` fill for clean line occlusion), minimal expressive eyes/brows/head-tilt, articulated 2D limbs (`head`, `torso`, `armL/R`, `legL/R`).
- **Yellow Accent Interaction (Resolved Q3):** Stickman interaction with `#E8BC48` accent elements (e.g., leaning on a highlighted block, looking at an `#E8BC48` node, reacting to a golden arrow/spark) is **permitted when visually meaningful**.
- **Interaction Patterns (`SR05`):**
  1. **Stickman ↔ Graphic Mark:** Thinking stickman tilting head / raising hand to chin in direct reaction to an animated `?` bounce (`SR02`).
  2. **Stickman ↔ Typography:** Character stepping beside or pointing toward a highlighted keyword as the `#E8BC48` bar sweeps in.
  3. **Stickman ↔ Dynamic Label:** Character tracking or glancing along the path of a sliding attached pill label (`SR01`).
  4. **Object ↔ Diagram Transformation:** A minimalist SVG smartphone morphing/expanding cleanly into an explanatory loop or feed diagram while the stickman observes or steps back.
- **Lightweight Restraint:** Drive character poses via clean 2D keyframe pose interpolation (`idle`, `thinking`, `pointing`, `overwhelmed`, `aha`, `stepBack`). Complex full-body acting or continuous walk cycles are **not** mandatory.

---

## MODULE 04 — ENVIRONMENT & SPATIAL SYSTEM

- **Stage Architecture `[RECOMMENDED]`:** Pure flat 2D `#FFFFFF` vector editorial space—zero 3D geometry or heavy shadows.
  - **Layer 0:** Pure `#FFFFFF` canvas.
  - **Layer 1 (Optional Drafting Grid — Resolved Q1):** Faint localized square grid (`#171717` or `#808080`, **disabled by default**, enabled only selectively for schematic beats at **`<= 5%` max opacity** with radial perimeter fade).
  - **Layer 2 (Text-Attached Underlays & Dimmed Context):** `#E8BC48` highlight bars (`scaleX`) and `#808080` dimmed prior clauses.
  - **Layer 3 (Primary Stage):** `#171717` Hanken Grotesk text, procedural SVG diagrams, attached pills, and stickman accent.
  - **Layer 4 (Foreground Marks & Selective Occlusion):** `#E8BC48` `trimPath` ovals/arrows/bursts and optional clean 2D vector occlusion (`REF-A` `E-A08` principle).

---

## MODULE 05 — COMPOSITION & CAMERA

### 5.1 Conservative Mobile Safe Framing (`SR06`) `[RECOMMENDED — v1.1]`
For the **`1080 × 1920`** (`9:16`) canvas, apply Unseen Logic's **internal provisional conservative safe area**:
- **Left boundary:** `80 px`
- **Right boundary:** `860 px` *(usable content width = `780 px`; reserves `220 px` right margin against Shorts action stack)*
- **Top boundary:** `240 px`
- **Bottom boundary:** `1560 px` *(usable content height = `1320 px`; clears Shorts bottom captions/handle)*

- **Boundary Rule:** All critical text, attached labels, keyword highlights, stickman poses, and informative diagrams MUST remain strictly inside `x: 80–860, y: 240–1560` across their **entire animated path**, not merely at rest. Purely decorative elements (e.g., peripheral grid fades or intentional edge-bleed dividers) may extend beyond this box when deliberate.
- **Disclaimer:** These bounds are **internal provisional requirements**, not universal official YouTube specifications.

### 5.2 Dynamic Composition & Virtual 2D Camera (`SR04`) `[RECOMMENDED — v1.1]`
Avoid repetitive slideshow replacement by evolving compositions continuously within semantic beats:
1. **Virtual 2D Camera Rig (`<CameraRig>`):** Smooth deterministic `x / y / scale` pan & drift across a unified canvas (`REF-A` `E-A04`–`E-A06`).
2. **Focus Shifting & Previous-Clause Dimming:** Camera pans or layout shifts toward the new insight while prior text smoothly dims `#171717 → #808080` (`REF-A` `E-A11`).
3. **Continuous Repositioning & Alternating Hierarchy:** Swap Text/Diagram vertical zones (`REF-B` `E-B14`) or condense a hero headline upward to make room for an incoming diagram.
4. **Text-to-Diagram & Symbol Transformation:** Transform a key phrase or object (e.g., phone icon) directly into a schematic diagram within the same beat without cutting to black/blank.
5. **Persistent Anchors:** Carry a shared vector node, line, or stickman seamlessly across beat boundaries.

---

## MODULE 06 — MOTION & ANIMATION LANGUAGE

### 6.1 Organic Controlled Graphic Motion (`SR02`) `[RECOMMENDED — v1.1]`
Graphic elements use expressive yet strictly deterministic and restrained motion:
- **Question Mark Bounce & Wiggle:** Crisp entry scale-pop + damped rotational wiggle (`±6° → ±2° → 0°`) synced to curiosity beat, then settling still.
- **Arrow Growth & Directional Motion:** SVG shaft draws along path (`stroke-dashoffset`) followed by arrowhead crisp pop/nudge along vector tangent (`REF-B` `E-B10`, `E-B14`).
- **Icon Anticipation & Settling:** Brief micro-pullback or compression (`scale: 0.92 → 1.05 → 1.00`, or `3–6 px` counter-nudge) before landing firmly.
- **Small Rotational Accents:** Subtle purposeful tilts (`±3°–8°`) on cards, badges, or burst ticks to convey momentum without cartoonish wobbling.
- **Highlight Expansion & Symbol Transformation:** Smooth `scaleX(0→1)` bar sweep (`REF-A` `E-A10`, `REF-B` `E-B14`) and clean SVG shape/bounds interpolation (e.g., phone outline → multi-node diagram).
- **Anti-Noise Guardrail:** Zero excessive rubbery oscillation, zero unseeded random jitter, zero constant decorative looping on inactive icons.

### 6.2 Dynamic Text Attachment Behaviors (`SR01`) `[RECOMMENDED — v1.1]`
- Every text-attached element (`MarkerHighlight`, `UnderlineStroke`, `AttachedPillLabel`, `AnnotationConnector`, `EmphasisCircle`) binds to its target text's **actual bounding box (`x, y, width, height`)** inside a shared coordinate container.
- When parent text pans, scales, or repositions (`SR04`), attached elements transform identically—preserving exact padding, baseline alignment, and arrow tip contact.
- Supported attachment animations: L→R highlight bar sweep, pill label slide-in from target edge, L→R SVG underline draw, clockwise elliptical circle draw, and synchronized multi-mark emphasis.

### 6.3 Adaptive Motion Envelope (`SR07`) `[RECOMMENDED — v1.1]`
- Motion durations use **flexible narrative ranges** governed by spoken VO cadence, semantic stress, and measured audio events—**never rigid frame constants**:
  - **Anticipation:** subtle pre-cue windup when motivated.
  - **Reveal:** clean text/diagram entry synced to spoken phrase onset.
  - **Emphasis:** `#E8BC48` highlight, scale pop, or vector mark hitting on vocal stress.
  - **Settling:** smooth ease-out deceleration (`cubic-bezier(0.22, 1, 0.36, 1)` or critically damped Remotion `spring`).
  - **Intentional Stillness:** deliberate reading hold after emphasis lands.
  - **Visual Continuity:** smooth camera/anchor bridge into next beat.

---

## MODULE 07 — TRANSITIONS & CONTINUITY

- **Transition Vocabulary (`[OBSERVED / RECOMMENDED]`):**
  - **2D Camera Pan (`REF-A` `E-A04`, `E-A05`):** Smooth spatial travel across the white stage (`~0.25s–0.50s` adaptive range).
  - **Zone Reposition / Slot Flip (`REF-B` `E-B14`):** Moving active diagram/text smoothly between upper and lower zones inside `x: 80–860, y: 240–1560`.
  - **Persistent Element Anchor:** Retaining one node, arrow, or stickman across state change.
  - **Clean `#E8BC48` Accent Wipe (`REF-B` `E-B04` adapted):** Brief directional bar wipe separating major structural shifts.
  - **Symbol-to-Diagram Morph (`SR02`, `SR04`):** Continuous geometric transformation without blank cuts.

---

## MODULE 08 — EDITORIAL RHYTHM & PACING

- **Adaptive Semantic Pacing (`SR07`) `[RECOMMENDED — v1.1]`:**
  - Tempo follows **actual measured VO clauses and pauses** (`~130–150 wpm` clear English delivery) or comfortable reading holds when silent.
  - Short axiomatic hooks (`REF-A`-style) may resolve in `1.5s–3.0s`; multi-part systemic diagrams (`REF-B`-style) expand naturally to `3.5s–7.0s+` so viewers never rush.
  - No mandatory beat counts or fixed cut quotas.

---

## MODULE 09 — TYPOGRAPHY & GRAPHIC SYSTEM

### 9.1 Font Hierarchy & Weights (Resolved Q2) `[RECOMMENDED — v1.1]`
- **Font Family:** **Hanken Grotesk** (loaded locally or via `@remotion/google-fonts`; disclose explicitly if any fallback is ever used).
- **Approved Weight Roles:**
  - **Primary Explanatory Text:** **Hanken Grotesk `500` (Medium)**.
  - **Strong Keyword / Headline Emphasis:** **Hanken Grotesk `800` (ExtraBold)**.
  - **Supporting / Secondary Hierarchy:** Weights **`400`–`700`** remain available where appropriate (e.g., `400` muted secondary/footnotes, `600`–`700` subheads and labels).

### 9.2 Typography Stability During Progressive Reveals (`SR03`) `[RECOMMENDED — v1.1]`
All 6 reveal modes MUST guarantee zero unintended text displacement:
1. **Word-by-Word Reveal:** Pre-lay out the full wrapped paragraph/clause so every word sits in its final `(x, y)` coordinates from frame 0; animate only `opacity` (`0→1`) and localized `translateY` inside the word span.
2. **Line-by-Line Reveal:** Pre-compute line breaks identically before reveal; never insert lines dynamically that push existing lines upward/downward unexpectedly.
3. **Clip-Mask Reveal (`REF-A` `E-A10`, `REF-B` `E-B06`):** Animate `clipPath` / alpha mask across static pre-measured text bounds.
4. **Typewriter Reveal (`REF-A` `E-A06`):** Reserve fixed line/word slot widths (or pre-split wrapped lines and slice characters per line) so approaching the right margin never causes a half-typed word to jump down mid-typing!
5. **Keyword Emphasis:** When a keyword scales or shifts weight, either pre-reserve its final bounding width or animate inside an explicitly choreographed layout container so neighbors do not jitter.
6. **Intentional Layout Transformation:** Explicitly distinguish **intentional animated reflow** (e.g., headline smoothly translating upward to make room for a diagram) from **accidental layout shifts** (unwanted wrapping, overlap, clipping, or baseline drift).

### 9.3 Mobile Readability Review (`SR06`) `[RECOMMENDED — v1.1]`
- **Size Audit:** v1.0's `24–32 px` supporting/pill label range on `1080×1920` maps to roughly `8–10.6 px` when viewed on a `360 px` wide mobile viewport (`~1/3` scale) — **borderline small for rapid Shorts scanning**.
- **Provisional Guidance & Validation Requirement:**
  - **Hero Statements:** `64–88 px` (`Hanken Grotesk 800/500`).
  - **Primary Explanatory Clauses:** `46–60 px` (`Hanken Grotesk 500` + `800` emphasis).
  - **Supporting / Attached Pill Labels:** Treat `28–36 px` as a safer starting target (`24–27 px` only for secondary micro-footnotes), and **require actual mobile-scale readability inspection during PoC** before locking final minimum font sizes.
- **No Redundant Bottom Subtitles:** On-canvas kinetic typography carries the spoken message; never overlay duplicate burned-in bottom captions.

---

## MODULE 10 — AUDIO & SYNCHRONIZATION

- **Voiceover (`[RECOMMENDED]`):** Clear English narration (`~130–150 wpm`), measured via `ffprobe` + word/clause alignment into a canonical `sync_manifest`.
- **Procedural SFX (Resolved Q4):** Subtle procedural UI/marker/whoosh SFX are **permitted selectively** to accentuate highlights, `?` pops, or transitions—**not mandatory**.
- **Music:** Optional light minimal underscore ducked cleanly beneath VO; silent/VO-only projects remain fully valid.
- **Master Clock Rule:** All animation timing derives deterministically from `t = frameIndex / fps` mapped to actual measured audio cues; pre-audio timings are strictly **`PROVISIONAL`**.

---

## MODULE 11 — EFFECTS, LIGHTING & FINISH

- Pure flat 2D editorial vector finish: zero typography drop-shadows, zero halftone raster grain, zero RGB chromatic split, zero heavy Gaussian glows, and zero unnecessary blur passes.

---

## MODULE 12 — PROGRAMMATIC IMPLEMENTATION (React + SVG + Remotion + FFmpeg)

### 12.1 Simplest Deterministic Technique per Behavior `[RECOMMENDED — v1.1]`
| Behavior | Simplest React + SVG + Remotion Implementation | Notes |
|---|---|---|
| **Bounding-box text attachment (`SR01`)** | Wrap target text + attached overlays inside a shared relative `inline-block` / `<g>` coordinate anchor (or pre-measure static text box via Remotion `measureText` / `getBoundingClientRect` once at static pose) so highlights, underlines, pills, circles, and connectors inherit exact `width/height` and parent transforms. | Zero manual pixel-offset guessing; tracks pans/scales automatically. |
| **Typography stability (`SR03`)** | Render full final text layout with invisible/clipped future tokens (`opacity: 0`, `clipPath`, or per-line character slice) so line breaks never shift mid-reveal. | Eliminates typewriter wrap-jump and word-pop jitter. |
| **Organic graphic motion (`SR02`)** | Pure frame-based `interpolate()` + `Easing.bezier(...)` or damped `spring()` for `?` bounce/wiggle, `strokeDashoffset` arrow growth, anticipation/settle scale curves, and SVG path/bounds transforms. | Deterministic on every frame; zero physics engines. |
| **Dynamic composition (`SR04`)** | Single `<CameraRig>` `translate3d/scale` transform + `<SlotSwap>` / `<FocusDim>` color interpolation (`#171717` ↔ `#808080`). | Avoids heavy scene-graph overhead. |
| **Visual interaction (`SR05`)** | Shared timeline cue IDs driving `<StickmanAccent pose={...} targetPoint={...} />`, `<KineticClause />`, and `<DiagramNode />` simultaneously. | Lightweight 2D joint angle interpolation only. |
| **Optional drafting grid** | Single SVG `<pattern>` `<rect>` (`<= 5%` opacity, radial mask), **disabled by default**. | Minimal DOM/GPU footprint. |
| **Video render & verification** | `npx remotion render` (`H.264 yuv420p 1080×1920 30fps`) + `ffmpeg`/`ffprobe` stream & contact-sheet verification. | Standard, reproducible pipeline. |

### 12.2 Core Reusable Primitives (Minimal Footprint)
`EditorialStage` (with `80–860 × 240–1560` safe-zone guide toggle), `CameraRig`, `AttachedTextAnchor` (`MarkerHighlight`, `UnderlineMark`, `AttachedPill`, `AnnotationConnector`, `EmphasisCircle`), `KineticClause` (`word`, `line`, `clip`, `typewriter`, `reflow`), `OrganicGraphic` (arrow, `?`, icon anticipation, symbol morph), `StickmanAccent`, and optional `DraftingGrid`.

---

## MODULE 13 — PLATFORM ADAPTATION & FEASIBILITY

- **Route A — Google Antigravity (`React + SVG + Remotion + FFmpeg`):** **Recommended.** Deterministic frame stepping, native bounding-box/SVG measurement, crisp Hanken Grotesk text, verified `.mp4` H.264/AAC output.
- **Route B — Gemini Canvas (Fallback):** **Conditional.** Live DOM/SVG preview works, but `canvas.captureStream()` requires drawing text/SVG onto `<canvas>` 2D for video export; MP4 export unverified without testing.

---

## MODULE 14 — STYLE BINDING & ADAPTABILITY

### 14.1 Consolidated Rules Table (`v1.1-draft`)
| Rule ID | Category | Basis | Activation | Rule Summary | Observable Criterion |
|---|---|---|---|---|---|
| **`CORE-01`** | STYLE CORE | `E-A13`, Brand | Always | `#FFFFFF` canvas, `#171717` ink, `#808080` neutral gray, optional `#E8BC48` functional accent. | `#FFFFFF` ground; primary text contrast `>= 12:1`; zero `#E8BC48` solo text on white. |
| **`CORE-02`** | STYLE CORE | `SR03`, Q2 | Always | Hanken Grotesk (`500` explanatory, `800` emphasis, `400–700` supporting) with **strict reveal stability**. | Zero unintended mid-reveal wrapping, overlap, clipping, or baseline jump. |
| **`CORE-03`** | STYLE CORE | `SR01`, `E-A10/11`, `E-B14` | Conditional | Highlights, underlines, pills, connectors, and circles derive bounds from target text and track parent motion. | Zero detached or misaligned highlights/labels when text moves or scales. |
| **`CORE-04`** | STYLE CORE | `E-B05`–`14`, Brand | Conditional | Procedural SVG diagrams + concise attached labels (`1–3` words) without repeating headline copy verbatim. | Diagram adds structural clarity; zero redundant full-sentence duplication. |
| **`CORE-05`** | STYLE CORE | `SR05`, Q3 | Conditional | Minimalist `#171717` stickman accent reacting to text, graphics, and (when meaningful) `#E8BC48` elements. | Consistent stroke/head proportions; purposeful grounded poses; no forced constant motion. |
| **`CORE-06`** | STYLE CORE | `SR02` | Conditional | Deterministic organic graphic motion (`?` wiggle, arrow growth, anticipation/settle, symbol transform) synced to cues. | Smooth easing/settle; zero excessive bounce, random jitter, or endless decorative loops. |
| **`CORE-07`** | STYLE CORE | `SR04`, `E-A04/11`, `E-B14` | Conditional | Beats evolve dynamically via 2D camera travel, focus dimming, repositioning, morphs, and persistent anchors. | Smooth visual continuity across semantic shifts; no flat slideshow cuts. |
| **`CORE-08`** | STYLE CORE | `SR06` | Always | Keep critical text, labels, diagrams, and stickman poses inside `x: 80–860, y: 240–1560` (`1080×1920` provisional). | Full moving bounding boxes stay inside safe area; mobile-scale legibility verified. |
| **`CORE-09`** | STYLE CORE | Tech Contract | Always | Deterministic React + SVG + Remotion + FFmpeg (`frameIndex / 30`); zero 3D, zero halftone cutouts, zero RGB split. | Frame-identical deterministic re-renders; minimal dependency footprint. |
| **`ADAPT-01`** | ADAPTIVE | Brand, `SR04` | Always | Adapt visual dominance (type vs. diagram vs. stickman) freely to content; no fixed media quotas. | Dominance serves comprehension of each beat. |
| **`ADAPT-02`** | ADAPTIVE | `SR07` | Always | Pace motion & holds dynamically from measured VO/audio cues or reading speed; preserve 6-phase envelope. | Readable holds; cues hit vocal stress cleanly. |
| **`ADAPT-03`** | ADAPTIVE | Q1 | Optional | Drafting grid (`<= 5%` opacity) disabled by default; enable selectively only for schematic clarity. | Off by default; never obscures text contrast. |
| **`ADAPT-04`** | ADAPTIVE | `SR06` | Always | Verify label sizing (`28–36 px` preferred target vs. `24–32 px` review) at mobile preview scale during PoC. | Labels legible at phone width without squinting. |
| **`ADAPT-05`** | ADAPTIVE | Q4 | Conditional | Procedural SFX permitted selectively on emphasis/transitions; VO-only or silent builds remain valid. | SFX never masks VO clarity. |
| **`CONTENT-01..04`** | FORBIDDEN | `E-A07..12`, `E-B05..19` | **Forbidden** | Exclude all REF-A & REF-B scripts, quotes, logos, halftone cutouts, gray vignette `#E4E4E4`, acid yellow `#E0E010`, RGB glitch, and exact shot sequences. | Zero reference copy, branding, or forbidden artifacts present. |
| **`OPT-01..04`** | OPTIONAL | `E-A08`, `E-B17` | Motivated | Optional 2D vector occlusion (`OPT-01`), `<= 5%` grid (`OPT-02`), selective SFX (`OPT-03`), 2–3 pillar summary (`OPT-04`). | Selected only when topic benefits. |

### 14.2 Style Binding Record Template (`v1.1-draft`)
```yaml
style_binding_record:
  style_id: "STYLE-UL-001"
  style_version: "1.1-draft"
  style_status: "DRAFT — PENDING USER APPROVAL"
  production_readiness: "PENDING POC VALIDATION"
  adaptation_completeness: "<FULL | PARTIAL — note omitted conditional traits>"
  applicable_core_rules: ["CORE-01", "CORE-02", "CORE-03", "CORE-04", "CORE-05", "CORE-06", "CORE-07", "CORE-08", "CORE-09"]
  adaptive_choices:
    format: "9:16 (1080x1920 @ 30fps, provisional safe box x:80-860 y:240-1560)"
    palette: ["#FFFFFF", "#171717", "#808080", "#E8BC48"]
    font: "Hanken Grotesk (500 primary / 800 emphasis; 400-700 supporting)"
    drafting_grid: "<disabled (default) | enabled <=5% in schematic beats>"
    stickman_role: "<reactive accent in beats X, Y | omitted>"
    sfx_policy: "<selective procedural SFX | none>"
    pacing_driver: "<measured English VO cues | silent reading hold>"
  content_exclusions_verified: ["CONTENT-01", "CONTENT-02", "CONTENT-03", "CONTENT-04"]
  selected_optional_techniques: ["<OPT-01..04 or NONE>"]
  evidence_and_status_note: "Synthesized from REF-A & REF-B; implementation_status: UNTESTED; mobile font minimum pending PoC verification."
```

### 14.3 Cross-Context Adaptations (Unchanged Principle, Updated to v1.1)
1. **Cognitive Bias Explainer (*"Why You Overestimate Busy People"*):** Uses Solo `Hanken Grotesk 800` hook + L→R `#E8BC48` highlight bound to text bounds → thinking stickman reacting to `?` bounce (`SR05`) → camera pan (`SR04`) + prior-clause `#808080` dimming → causal flow diagram.
2. **Invisible Digital System (*"How Infinite Feeds Hijack Stopping Cues"*):** Phone outline morphing into vertical infinite-loop diagram (`SR02`, `SR05`) + optional `<= 5%` grid (`Q1`) + attached pill labels tracking camera drift (`SR01`) within `x: 80–860, y: 240–1560` (`SR06`).
3. **Silent Visual Essay (*"The Paradox of Choice"*):** Characterless adaptation (`CORE-05` omitted) relying on stable pre-laid-out typography (`SR03`), expanding option pills, and adaptive silent reading holds (`SR07`).

---

## MODULE 15 — ANTI-PATTERNS & ORIGINALITY

1. **Detached Highlights / Drifting Labels (`SR01` failure):** Hardcoding screen coordinates for highlight bars, underlines, or pill labels separately from text bounds.
2. **Layout-Jump Reveals (`SR03` failure):** Letting typewriter or word-by-word reveals cause mid-word line-wrap jumps, overlapping lines, or baseline shifts.
3. **Excessive / Unmotivated Motion (`SR02` failure):** Hyperactive rubbery bouncing, random jitter, or continuous decorative idling on static icons.
4. **Slideshow Cuts (`SR04` failure):** Replacing the entire screen with unrelated static layouts every 2 seconds instead of evolving composition continuously.
5. **Shorts UI Clipping (`SR06` failure):** Allowing critical text, labels, or moving stickman limbs to exit `x: 80–860, y: 240–1560`.
6. **Unreadable Micro-Labels (`SR06` failure):** Shipping `24 px` labels without phone-scale visual verification.
7. **Forbidden Reference Artifacts (`CONTENT-01..03`):** Halftone cutouts, torn-paper edges, RGB chromatic split, `#E4E4E4` vignette, `#E0E010` acid yellow, or `#E8BC48` solo text on `#FFFFFF`.
8. **Over-Engineering:** Introducing Three.js/WebGL, physics engines, or monolithic animation frameworks.

---

## MODULE 16 — QC, PROOF OF CONCEPT & VALIDATION PLAN (`v1.1`)

### 16.1 Expanded Acceptance QC Matrix (Status on New Builds: `PASS` / `FAIL` / `N/A` / `UNVERIFIED`)
> **Rule:** Implementation-dependent gates MUST remain **`UNVERIFIED`** until actual rendered output frames and encoded `.mp4` streams are inspected.

| QC ID | Validation Area | Observable Acceptance Criterion | Current Status |
|---|---|---|---|
| `QC-01` | **Brand Identity & Palette** | Pure `#FFFFFF` canvas, `#171717` ink, `#808080` secondary, `#E8BC48` accent (never `#E8BC48` text solo on `#FFFFFF`), Hanken Grotesk (`500`/`800`) verified loaded. | `UNVERIFIED` |
| `QC-02` | **Text Attachment Accuracy (`SR01`)** | Highlights, underlines, pills, connectors, and circles align cleanly to target text bounds across static, scaled, and panning frames (`<= 2px` drift tolerance). | `UNVERIFIED` |
| `QC-03` | **Typography Stability (`SR03`)** | Progressive reveals (`word`, `line`, `clip`, `typewriter`) show zero unintended wrapping jumps, glyph overlap, or baseline shift. | `UNVERIFIED` |
| `QC-04` | **Highlight Alignment (`SR01`)** | `#E8BC48` highlight bars cover target phrase cleanly with balanced vertical/horizontal padding and zero text clipping. | `UNVERIFIED` |
| `QC-05` | **Label Readability (`SR01`, `SR06`)** | Attached pill labels (`1–3` words) remain crisp, uncrowded, and never duplicate full headline copy. | `UNVERIFIED` |
| `QC-06` | **Safe Framing (`SR06`)** | All critical text, diagrams, labels, and **full moving stickman bounds** remain inside `x: 80–860, y: 240–1560` across sampled & peak-motion frames. | `UNVERIFIED` |
| `QC-07` | **Motion Continuity & Restraint (`SR02`, `SR04`)** | Transitions (`camera pan`, `slot swap`, `morph`, `anchors`) resolve smoothly with zero single-frame pops, zero excessive bounce, and proper stillness holds. | `UNVERIFIED` |
| `QC-08` | **Character Consistency (`SR05`)** | *(If stickman used)* Uniform `#171717` stroke, `#FFFFFF`-filled head, clean grounded contacts, purposeful interaction with text/graphics/`#E8BC48`; else `N/A`. | `UNVERIFIED` |
| `QC-09` | **Semantic Synchronization (`SR07`)** | *(If audio used)* Measured audio length matches timeline; reveals/highlights align to spoken cues within `<= ±100ms`; else `N/A`. | `UNVERIFIED` |
| `QC-10` | **Mobile Readability (`SR06`)** | Rendered output inspected scaled to phone preview width (`~360px`) confirming minimum label/body readability (`24–32px` vs. `28–36px` verified). | `UNVERIFIED` |
| `QC-11` | **Rendering Determinism & Visual Restraint** | Two identical frame renders match bit-for-bit/visually; zero 3D, zero RGB split, zero halftone noise, optional grid `<= 5%` (off by default). | `UNVERIFIED` |
| `QC-12` | **Regression Prevention & Export Check** | Encoded `.mp4` (`1080×1920`, `30 fps`, `yuv420p`) verified via `ffprobe` + contact-sheet frames; shared primitives pass without breaking prior valid states. | `UNVERIFIED` |

### 16.2 Future Separately Authorized PoC Plan *(Not Executed)*
- **Scope (only after explicit user approval):** `25–30s` original Unseen Logic Short (`1080×1920`, `30 fps`, React + SVG + Remotion + FFmpeg) exercising `AttachedTextAnchor`, stable progressive reveals (`SR03`), continuous camera/focus shift (`SR04`), organic `?`/arrow/symbol transform (`SR02`), stickman interaction (`SR05`), `80–860 × 240–1560` safe bounds (`SR06`), and phone-scale readability test (`QC-10`).
- **Current Status:** **`UNTESTED`** / **`PENDING POC VALIDATION`**.

---

## MODULE 17 — EVIDENCE, LIMITATIONS, RESOLVED DECISIONS & REFINEMENT NOTES

### 17.1 Reference Evidence Traceability
- **REF-A Observed Evidence:** `E-A01`–`E-A13` in [REF_A_STYLE_ANALYSIS.md](REF_A_STYLE_ANALYSIS.md).
- **REF-B Observed Evidence:** `E-B01`–`E-B20` in [REF_B_STYLE_ANALYSIS.md](REF_B_STYLE_ANALYSIS.md).
- **Comparative Synthesis:** [DUAL_REFERENCE_COMPARISON.md](DUAL_REFERENCE_COMPARISON.md).
- **v1.0 Baseline Preserved:** [STYLE_UL_001_DRAFT.md](STYLE_UL_001_DRAFT.md) (unmodified).

### 17.2 Resolved Decisions (Module 17.3 Updates Applied in v1.1)
1. **Drafting Grid (`OPT-02` / `ADAPT-03`):** Optional, **disabled by default**; maximum suggested opacity **`5%`**.
2. **Typography Weights (`CORE-02`):** **Hanken Grotesk `500`** for primary explanatory text and **`800`** for strong emphasis; weights **`400–700`** remain available where appropriate.
3. **Stickman & Yellow Accent Interaction (`CORE-05`, `SR05`):** Stickman interaction with `#E8BC48` elements is **permitted when visually meaningful**.
4. **Procedural SFX (`OPT-03` / `ADAPT-05`):** **Permitted selectively**; not mandatory.
5. **Style Library Promotion:** Allowed **only after explicit user approval and successful PoC validation**.

### 17.3 Remaining Analysis & Validation Limitations `[UNVERIFIED]`
1. **Source File Opacity (`REF-A` & `REF-B`):** Original authoring software, exact pre-compression hex values, exact commercial font files, and isolated audio stems remain **`[UNVERIFIED]`**.
2. **Untested Synthesis & Primitives:** `AttachedTextAnchor` bounding-box logic, `SR03` reveal stability, and `SR05` stickman-diagram interactions are specified conceptually/technically (`[RECOMMENDED — v1.1]`), not yet implemented or rendered (**`UNTESTED`**).
3. **Provisional Safe Area & Minimum Font Thresholds:** `x: 80–860, y: 240–1560` are internal provisional bounds, and the exact minimum comfortable mobile label size (`24–32 px` vs. `28–36 px`) requires **actual PoC phone-scale inspection** (`QC-10`) before final lock.
4. **Unbenchmarked Render Performance:** Remotion CPU render time and Chromium text measurement determinism remain **`[UNVERIFIED]`** until PoC execution.
