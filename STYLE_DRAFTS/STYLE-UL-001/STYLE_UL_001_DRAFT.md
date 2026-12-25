---
style_id: STYLE-UL-001
style_name: "Editorial Kinetic Motion Graphics"
style_version: "1.0-draft"
status: "DRAFT — PENDING USER APPROVAL"
reference_sources:
  - "REF-A: Burzaev_studio_pindown.io_1796446539.mp4"
  - "REF-B: aleait_solutions_pindown.io_1796446484.mp4"
target_channel: "Unseen Logic (Modern Human Behavior & Invisible Systems)"
production_medium: "2D Procedural Vector Editorial Motion Graphics + Kinetic Typography + Expressive Line-Art Stickman Accent (React + SVG + Remotion + FFmpeg)"
analysis_status: "complete_for_source_streams"
implementation_status: "untested"
mcd_compatibility: "MCD v1.7 — Style-Aware & Platform-Adaptive"
revision_basis: "Initial dual-reference synthesis combining REF-A & REF-B evidence with Unseen Logic brand specification"
---

# STYLE PROFILE DRAFT: Editorial Kinetic Motion Graphics (`STYLE-UL-001`)

> **Status:** **`DRAFT — PENDING USER APPROVAL`** (Do NOT lock, move into `STYLE_LIBRARY/`, or start video production/PoC without explicit user approval.)
> **Core Principle:** *Analyze once. Create many.*
> `STYLE-UL-001` synthesizes REF-A's pure `#FFFFFF` editorial clarity, spatial camera continuity, and refined kinetic typography (`E-A04`–`E-A12`) with REF-B's structured split-zone explanatory diagrams, attached labels, and sweeping highlighter mechanics (`E-B05`–`E-B17`), re-engineered onto Unseen Logic's deterministic, lightweight **React + SVG + Remotion + FFmpeg** stack with **Hanken Grotesk**, **`#FFFFFF` / `#171717` / `#E8BC48`**, and an original expressive **line-art stickman accent**.

---

## Application Contract — v1.0-draft (Read Before Using)

1. **Content Autonomy & Precedence:**
   - **First:** User-approved educational topic, factual accuracy, originality, and YouTube Shorts (`9:16`, `1080×1920`, `30 fps`) platform constraints.
   - **Second:** Applicable **STYLE CORE** rules (`CORE-01`–`CORE-07`).
   - **Third:** **STYLE ADAPTIVE** rules (`ADAPT-01`–`ADAPT-04`), tuning pacing, diagram type, accent density, and stickman involvement to the topic.
   - **Never a Mandate:** **CONTENT SPECIFIC** elements (`CONTENT-01`–`CONTENT-04`) from REF-A and REF-B are strictly excluded.
   - **Purpose-Driven Only:** **OPTIONAL TECHNIQUES** (`OPT-01`–`OPT-04`) apply only when motivated by the script.
2. **Conditional Elements (No Hidden Formula):**
   - Never force stickman motion in every beat; the stickman is an **expressive behavioral accent**, not an always-moving protagonist. Characterless pure-diagram/typographic beats and silent/ambient educational cards are fully valid.
   - Never force background music, constant SFX, RGB glitch, halftone cutouts, or fixed 2-second cut quotas.
3. **Scope & Approval Lock:**
   - This document is a candidate profile only (`implementation_status: untested`, fidelity **`UNTESTED`**). No existing Style Library files, MCD/MVCD documents, or `UL-EXP-001` were altered.

---

## Epistemic Labeling Convention

- **`[OBSERVED]`** — Directly verified in extracted frames, dense strips, `ffprobe` metadata, audio waveforms, PIL color sampling, or direct playback of REF-A (`E-A01`–`E-A13`) and REF-B (`E-B01`–`E-B20`).
- **`[INFERRED]`** — Plausibly deduced from visual/temporal mechanics (e.g., easing behavior, virtual camera rig, raster asset sourcing).
- **`[UNVERIFIED]`** — Cannot be established from compressed reference MP4s (e.g., exact original font files, authoring tools, separate audio stems) or has not yet been rendered/tested in `STYLE-UL-001`.
- **`[RECOMMENDED]`** — Original design, technical implementation, and feasibility specifications for Unseen Logic.

---

## MODULE 01 — STYLE IDENTITY

### 1.1 Style Overview
- **Candidate Name `[RECOMMENDED]`:** *Editorial Kinetic Motion Graphics* — a crisp, high-contrast, white-canvas 2D vector motion system built to make **modern human behavior and invisible systems** immediately intuitive.
- **Visual Grammar `[RECOMMENDED]`:** Graphic-led storytelling where **Hanken Grotesk kinetic typography**, **sweeping `#E8BC48` highlights/annotations**, **clean procedural SVG diagrams with attached labels**, and **occasional expressive `#171717` line-art stickman reactions** share one coherent spatial canvas.
- **Visual Density `[OBSERVED / RECOMMENDED]`:** Low-to-moderate (`55%–85%` uncluttered `#FFFFFF` negative space, synthesized from REF-A's `70–90%` `[E-A07–E-A12]` and REF-B's `45–60%` `[E-B05–E-B17]`). Every beat isolates **1 focal sentence/idea** paired with **0–1 primary diagram or metaphor cluster**.
- **Viewer Experience `[RECOMMENDED]`:** Smart, calm, visually authoritative, and effort-free to scan at mobile Shorts scale—feeling like an interactive NYT/WaitButWhy/editorial diagram coming alive in real time rather than a noisy agency template.

### 1.2 Topic-Independent Recognition Criteria (`CORE-01`–`CORE-07`)
1. **Pure White Editorial Canvas (`CORE-01`):** `#FFFFFF` background with `#171717` primary ink; zero gray paper vignettes or heavy background textures.
2. **Hanken Grotesk Kinetic Typography (`CORE-02`):** Single-family geometric/humanist grotesk with deliberate weight/scale hierarchy, tight headline tracking, and speech-locked reveals.
3. **Animated `#E8BC48` Keyword Highlights & Vector Marks (`CORE-03`):** Sweeping highlight bars behind `#171717` ink, plus clockwise `trimPath` ovals, underlines, and directional arrows.
4. **Graphic-Led Systemic Metaphors & Attached Labels (`CORE-04`):** Clean procedural SVG diagrams (`1.5–2.5px` strokes) with concise attached pill/node labels (`1–3` words) instead of duplicated poster text.
5. **Expressive Line-Art Stickman Accent (`CORE-05`, Conditional):** Minimalist `#171717` stickman acting as behavioral punctuation interacting with diagrams/text when human psychology is illustrated.
6. **Meaningful Spatial Transformations (`CORE-06`):** 2D virtual camera pans, Top/Bottom split-zone slot swaps, focus-dimming reframes, and persistent vector anchors.
7. **Deterministic Procedural Purity (`CORE-07`):** 100% React + SVG + Remotion vector rendering; zero 3D meshes, zero halftone raster cutouts, zero RGB chromatic split.

---

## MODULE 02 — VISUAL LANGUAGE

### 2.1 Color System `[RECOMMENDED]`
| Role | Hex | Usage Rule | Source Rationale |
|---|---|---|---|
| **Canvas Ground** | `#FFFFFF` | Pure white backdrop across all scenes. | Brand requirement + REF-A (`E-A13`). |
| **Primary Ink** | `#171717` | Headlines, diagram strokes, stickman, primary icons, borders. | Brand requirement; avoids harsh digital `#000000` edge aliasing while matching `#FFFFFF` contrast (`> 17:1`). |
| **Secondary / Dimmed Ink** | `#737373`–`#808080` | Dimmed prior clauses during focus shifts, hairline grids (`5%` `#171717`), subtle metadata/ticks. | REF-A focus-shift dimming (`E-A11`). |
| **Soft Surface Tint (Optional)** | `#F5F5F5` | Minimal card/pill background fill when distinguishing diagram nodes. | Cleaner procedural substitute for REF-B paper cutouts (`E-B13`). |
| **Editorial Accent (Optional)** | `#E8BC48` | Sweeping highlighter bars behind `#171717` text, SVG circles/underlines/arrows, subtle insight highlights. | Brand requirement + refined warmth vs. REF-B acid yellow (`E-B20`) & REF-A gold (`E-A13`). |

- **Contrast Guardrail `[RECOMMENDED]`:** **Never** render `#E8BC48` solo display text directly on `#FFFFFF` without `#171717` ink (correcting REF-A's low-contrast pale yellow words `"The"`/`"time."` `[E-A05]`). Use `#E8BC48` *behind* `#171717` text or as vector strokes/markers.

### 2.2 Shape Language & Line Discipline `[RECOMMENDED]`
- **Uniform Vector Grammar:** Crisp geometric shapes (`8–14px` pill/card corner radii), uniform `2px–3px` rounded-cap SVG strokes (`strokeLinecap="round"`, `strokeLinejoin="round"`), replacing REF-A's mixed 3D/2D assets (`E-A08`) and REF-B's torn-paper raster edges (`E-B08`).
- **Negative Space:** Maintain `55%–85%` open `#FFFFFF` across every frame so diagrams and kinetic words breathe effortlessly on mobile screens.

---

## MODULE 03 — CHARACTER & SUBJECT DESIGN

### 3.1 Primary Visual Actors `[RECOMMENDED]`
- **Kinetic Typography & System Diagrams are the primary visual actors** (synthesizing REF-A's type-led scenes and REF-B's diagrammatic explainers). Words, causal arrows, sliders, loops, and UI/schematic nodes carry the core explanation.

### 3.2 Original Expressive Line-Art Stickman (Conditional Accent) `[RECOMMENDED]`
- **Role:** Behavioral/emotional accent—reacting to an invisible system (e.g., overwhelmed by stacked notifications, trapped in a feedback loop, looking up at a shifting metric, or calmly stepping outside a frame). **Not** required to walk or animate continuously in every beat.
- **Design Grammar:**
  - `#171717` uniform rounded-cap line stroke (`3px–4px` at `1080×1920`).
  - Unfilled circular head (`#FFFFFF` interior fill so it cleanly occludes lines behind it), restrained minimal eyes/brow/posture cues (`dot eyes`, slight tilt/slump/lean) without cartoon slapstick clutter.
  - Articulated 2D vector limbs (`head`, `spine/torso`, `armL/R` with elbow bend, `legL/R` with knee bend) driven by discrete pose interpolation (`idle`, `curiousTilt`, `overwhelmed`, `reach`, `aha`, `stepBack`).
- **Interaction with Text & Diagrams:** Can sit on a diagram bar, lean against a card, point toward an `#E8BC48` node, or stand beside a keyword—grounded cleanly on a visible baseline/edge (no unintentional floating).

---

## MODULE 04 — ENVIRONMENT & SPATIAL SYSTEM

- **Stage Architecture `[RECOMMENDED]`:** Pure **flat 2D editorial canvas (`#FFFFFF`)** with optional subtle spatial cues—**zero 3D scenes, zero perspective tilted rooms, zero drop-shadow clutter**.
  - **Layer 0 (Ground):** Pure `#FFFFFF`.
  - **Layer 1 (Optional Localized Drafting Grid):** Faint `32px–40px` square grid in `#171717` at `4%–6%` opacity with radial CSS/SVG mask fade behind dense diagram/headline zones (adopted & refined from REF-B `[E-B05, E-B10]`).
  - **Layer 2 (Background Emphasis / Dimmed Context):** Sweeping `#E8BC48` highlight bars and dimmed `#808080` prior phrases.
  - **Layer 3 (Primary Content):** `#171717` Hanken Grotesk typography, procedural SVG diagrams, attached pill labels, and stickman accent.
  - **Layer 4 (Selective Foreground Occlusion & Marks):** `#E8BC48` `trimPath` ovals/arrows and occasional clean vector occlusion (inspired by REF-A `A-B02` `[E-A08]`, e.g., a crisp vector magnifying lens or card passing over/behind text).

---

## MODULE 05 — COMPOSITION & CAMERA

### 5.1 Framing & Safe Zones for YouTube Shorts (`9:16`, `1080×1920`) `[RECOMMENDED]`
- **Safe Content Box:** Keep all critical typography, labels, and stickman poses inside `x: 80–960` (`~7.5%–11%` side margins) and `y: 220–1520` (clearing YouTube Shorts top title/status bar and bottom channel handle/caption/like-button overlay).
- **Modular Layout Patterns (Synthesized from REF-A & REF-B):**
  1. **Center Editorial Solo (`REF-A`):** Centered kinetic phrase + `#E8BC48` highlight/oval (`y: 750–1100`) for hooks, definitions, and punchlines (`E-A10`, `E-A11`).
  2. **Top/Bottom Split-Zone (`REF-B`):** `Text + Faint Grid` (`40%`) paired with `Diagram + Stickman` (`60%`), alternating Top/Bottom between consecutive beats (`E-B06`, `E-B10`, `E-B14`).
  3. **Progressive Vertical Stack (`REF-B`):** `3–4` clean vector cards/nodes stacking vertically (`y: 350–1400`) as VO enumerates steps or examples (`E-B09`, `E-B13`).
  4. **Horizontal Causal Flow (`REF-B` + `REF-A`):** Left cluster (`Input/Chaos`) → `#E8BC48` animated arrow → Right cluster (`System/Outcome`), or camera pan left→right along a timeline (`E-B14`, `E-A11`).

### 5.2 Virtual 2D Camera Rig `[RECOMMENDED]`
- **Camera Behavior:** One lightweight SVG/DOM `<CameraStage x y scale>` transform interpolating smoothly across beats (`0.30s–0.45s` cubic/quartic ease-out pans inspired by REF-A `A-T01`, `A-T02`, `A-B06` `[E-A04–E-A06]`), plus optional subtle `1.00 → 1.03` gentle drift during long diagram holds. Never shake or overshoot frantically.

---

## MODULE 06 — MOTION & ANIMATION LANGUAGE

### 6.1 Core Kinetic Primitives `[RECOMMENDED]`
1. **Left-to-Right Soft Clip/Opacity Reveal (`REF-A A-B05`, `REF-B B-B02`):** `clipPath` or linear-gradient alpha mask sweeping left-to-right (`0.20s–0.40s` per clause) for clean sentence delivery (`E-A10`, `E-B06`).
2. **Word-by-Word / Clause-by-Clause Stagger (`REF-A A-B02/03`, `REF-B B-B11`):** Each word/clause enters with `opacity: 0→1` + subtle `translateY: 10px→0` (`~0.18s–0.25s`, ease-out `[0.22, 1, 0.36, 1]`) locked to VO timestamps.
3. **Per-Character Typewriter Reveal (`REF-A A-B06`):** Deterministic `text.slice(0, visibleChars)` (`E-A06`) for short axiomatic definitions or system rules (`<= 6` words).
4. **Clause Focus-Shift & Dimming (`REF-A A-B06`):** Camera pans or layout shifts while prior clause dims `#171717 → #808080` and new punchline lands sharp (`E-A11`).
5. **Sweeping `#E8BC48` Highlighter Bar (`REF-A A-B05`, `REF-B`):** Rectangle behind keyword expanding `width: 0% → 100%` (`~0.25s–0.35s` ease-out) right on vocal stress (`E-A10`, `E-B14`).
6. **SVG `stroke-dashoffset` Draw-On (`REF-A A-B03/06`, `REF-B`):** Clockwise hand-drawn-feel vector oval around keyword (`E-A11`), curved causal arrows (`E-B10`), underlines, and growing loop/road paths (`E-A09`).
7. **Expressive Stickman Pose Beat (`UL Original`):** Smooth spring/ease-out keyframe interpolation between crisp SVG joint poses (`~0.30s`), followed by subtle breathing/hold stillness (`1–3s`) so text remains primary.
8. **Intentional Stillness:** After an emphasis mark lands, hold `0.4s–1.2s` clean stillness so viewers read and absorb the system logic.

---

## MODULE 07 — TRANSITIONS & CONTINUITY

| Transition Type | Duration `[RECOMMENDED]` | Origin | When to Use |
|---|---|---|---|
| **2D Camera Pan (H/V)** | `0.30s–0.45s` | REF-A (`E-A04`, `E-A05`) | Moving along a causal chain or reframing a sentence (`Clause A → Clause B`). |
| **Top/Bottom Slot Swap** | `0.30s–0.40s` | REF-B (`E-B14`) | Keeping the current diagram visible while rotating text focus (e.g., problem → mechanism). |
| **Persistent Element Anchor** | `0.35s–0.50s` | Synthesis (`E-B14`, `STYLE-002`) | Carrying one shared SVG node, arrow, or stickman smoothly into the next scene's layout. |
| **Clean `#E8BC48` Wipe** | `0.25s–0.35s` | REF-B (`E-B04` `10.0s`) | Separating major chapters (`Part 1 → Part 2`). |
| **Scale/Fade Clean Cut** | `0.15s–0.25s` | REF-A (`E-A05`) | Shifting from complex diagram back to pure solo-typography hook/punchline. |

---

## MODULE 08 — EDITORIAL RHYTHM & PACING

- **Adaptive Pacing Range `[RECOMMENDED]`:**
  - **Hook / Axiomatic Statement (`REF-A` influence):** `1.5s–3.0s` per micro-beat (`3–7` words).
  - **System / Diagram Explanation (`REF-B` influence):** `3.0s–6.5s` per visual beat (`1` diagram + `1` text block + `1–4` attached labels).
- **Driver:** Always driven by **actual measured VO clauses** (`130–150 wpm` clear English cadence) or comfortable silent reading time—never an artificial fixed timer.

---

## MODULE 09 — TYPOGRAPHY & GRAPHIC SYSTEM

- **Font Family `[RECOMMENDED — Brand Lock]`:** **Hanken Grotesk** (`400 Regular`, `500 Medium`, `700 Bold`, `800 ExtraBold`). Load locally in Remotion (`@remotion/google-fonts` or local `.woff2`/`.ttf` in `SHARED_ASSETS/FONTS/`). Disclose explicitly if fallback is ever used.
- **Scale & Tracking Rules (at `1080×1920`) `[RECOMMENDED]`:**
  - **Solo Hero Statement:** `68–88px`, Bold/ExtraBold (`700–800`), tracking `-0.03em`, line-height `1.08`.
  - **Split-Zone Narrative Clause:** `48–62px` (`Medium 500` base + `Bold/ExtraBold 700–800` keyword scale pop up to `1.25×`, adopted from REF-B `E-B12`), tracking `-0.025em`.
  - **Attached Diagram / Pill Labels:** `24–32px`, `Medium/Bold (500–700)`, uppercase or sentence-case inside clean `#FFFFFF`/`#F5F5F5` rounded pills (`1.5px` `#171717` border).
  - **Micro-Annotation / Footnote:** `22–26px`, `#737373`, tracking `0.00em` (inspired by REF-A quote `E-A07`).
- **Caption Rule:** Because kinetic typography on-canvas *is* the primary visual narrative, **never** layer redundant bottom TikTok captions over scenes.

---

## MODULE 10 — AUDIO & SYNCHRONIZATION

- **Voiceover (`[RECOMMENDED]`):** Clean, calm, curious English narration (`~130–150 wpm`), matching REF-A's composed clarity (`E-A03`) with REF-B's structured explanatory pacing (`E-B03`).
- **Music & SFX (`[RECOMMENDED — Conditional]`):** Optional subtle minimal pulse/ambient underscore ducked cleanly (`-18` to `-24 dB` below VO) + light crisp UI/marker/whoosh SFX synced to highlight sweeps and diagram transitions. Silent/no-BGM mode is valid.
- **Synchronization Architecture:**
  - Single deterministic master timeline: `t = frameIndex / 30`.
  - All word/clause/highlight timestamps live in one typed `sync_manifest` generated from **measured actual audio** (`ffprobe` + forced alignment/waveform verification).
  - Any timing prior to actual audio ingest MUST be labeled **`PROVISIONAL`**.

---

## MODULE 11 — EFFECTS, LIGHTING & FINISH

- **Clean Flat Vector Finish (`[RECOMMENDED]`):** Zero drop-shadows on typography, zero halftone paper grain, zero RGB chromatic split, zero heavy Gaussian glows/blooms, zero camera lens flares.
- **Motion Blur Policy:** Prefer crisp eased transforms; avoid expensive per-frame directional blur filters (`REF-A` `E-A04`) unless applied lightly only during `<= 6`-frame whip transitions.

---

## MODULE 12 — PROGRAMMATIC IMPLEMENTATION (React + SVG + Remotion + FFmpeg)

### 12.1 Simplest Recommended Implementation per Motion Behavior `[RECOMMENDED]`
| Motion Behavior | Source Inspiration | Simplest Deterministic Technique (React + SVG + Remotion) | Complexity |
|---|---|---|---|
| **Soft L→R text reveal** | REF-A (`E-A10`), REF-B (`E-B06`) | CSS `clipPath: inset(0 ${100-p}% 0 0)` or CSS `maskImage: linear-gradient(...)` driven by `interpolate(frame, ...)` | Very Low |
| **Word / clause stagger** | REF-A (`E-A08`), REF-B (`E-B14`) | Split phrase into `<span>` word tokens; each token interpolates `opacity` (`0→1`) and `translateY` (`10→0`) from its manifest `startFrame` | Very Low |
| **Per-character reveal** | REF-A (`E-A06`) | `text.slice(0, Math.floor(interpolate(frame, [f0, f1], [0, text.length])))` | Trivial |
| **Focus-shift & clause dimming** | REF-A (`E-A11`) | `<CameraStage x={interpX}>` + interpolate prior phrase color `#171717 → #808080` | Low |
| **`#E8BC48` marker highlight bar** | REF-A (`E-A10`), REF-B (`E-B14`) | `<span style={{position:'relative'}}>` with behind-text `<span style={{transform: scaleX(p), transformOrigin:'left', background:'#E8BC48'}} />` | Trivial |
| **Elliptical circle / arrow / path draw** | REF-A (`E-A09`, `E-A11`), REF-B (`E-B10`) | SVG `<path strokeDasharray={len} strokeDashoffset={len * (1 - p)} />` (`p` from `Easing.out(Easing.cubic)`) | Very Low |
| **Attached diagram labels & stacks** | REF-B (`E-B09`, `E-B13`, `E-B14`) | Flex/absolute SVG+HTML card components with `scale` (`0.92→1`) + `opacity` + `<line>` connectors (`strokeDashoffset`) | Low |
| **Localized drafting grid** | REF-B (`E-B05`) | Lightweight SVG `<pattern>` rect (`#171717` at `0.05` opacity) with radial `<mask>` fade | Very Low |
| **Expressive stickman accent** | Unseen Logic Original | Parameterized SVG `<Stickman pose={...} />` interpolating 2D `(x, y, angle)` joint keyframe states cleanly via `interpolate()` | Low–Med |
| **2D Virtual Camera & slot swaps** | REF-A (`E-A04`), REF-B (`E-B14`) | Single parent `<div>` with `transform: translate3d(x, y, 0) scale(s)` using `Easing.bezier(0.22, 1, 0.36, 1)` | Very Low |
| **Final encoding & audio mux** | Pipeline Requirement | Remotion CLI (`npx remotion render` → `libx264`, `yuv420p`, `30fps`) + `ffmpeg` verification/loudness normalization (`ffprobe` checked) | Standard |

### 12.2 Reusable Motion Primitives Architecture `[RECOMMENDED]`
- `EditorialStage`: Fixed `1080×1920` `#FFFFFF` root with safe-zone guides (dev-only) and optional `<DraftingGrid />`.
- `CameraRig`: Deterministic 2D `x/y/scale` viewport wrapper.
- `KineticClause`: Supports modes `'wipe' | 'word-stagger' | 'typewriter' | 'solo'` + inline `<MarkerHighlight color="#E8BC48" />` and `<FocusDim />`.
- `VectorAnnotation`: `circleLoop`, `underline`, `curvedArrow`, `burstTicks` via SVG `strokeDashoffset`.
- `DiagramNode` & `AttachedLabel`: Modular SVG schematic blocks + pill tags for causal loops, stacks, and input→output flows.
- `StickmanAccent`: Minimalist `#171717` articulated SVG figure with discrete behavioral pose presets.

---

## MODULE 13 — PLATFORM ADAPTATION & FEASIBILITY

### 13.1 Route A — Google Antigravity (Recommended Production Route) `[RECOMMENDED]`
- **Feasibility:** **High.** Native Node + React + SVG + Remotion + local `ffmpeg`/`ffprobe` produces pixel-sharp vector Hanken Grotesk text, deterministic frame-by-frame PNG/MP4 rendering (`1080×1920`, `30 fps`, `yuv420p`), exact audio alignment, and automated `ffprobe` + contact-sheet QC.
- **Dependencies:** Minimal (`remotion`, `react`, `react-dom`, `@remotion/google-fonts` or local `.woff2`). Zero Three.js, zero WebGL shaders, zero headless-screenshot hacks, zero heavy image assets.
- **Token & Render Efficiency:** Pure SVG + DOM components keep code modular, short, and fast to render on CPU without GPU shader compilation.

### 13.2 Route B — Gemini Canvas (Fallback Sandbox Route) `[RECOMMENDED]`
- **Feasibility:** **Conditional / Moderate.** Pure SVG + HTML/CSS works well for previewing, *but* `canvas.captureStream()` does **not** capture DOM/HTML typography; exporting video inside Canvas requires rendering Hanken Grotesk text and SVG paths onto a 2D `<canvas>` context (or accepting WebM-only preview without verified MP4 export). Route A (Antigravity + Remotion + FFmpeg) is strongly preferred.

---

## MODULE 14 — STYLE BINDING & ADAPTABILITY

### 14.1 Consolidated Production Rules Table
| Rule ID | Category | Evidence / Basis | Activation | Production Instruction | Acceptance Criterion |
|---|---|---|---|---|---|
| **`CORE-01`** | STYLE CORE | `E-A13`, Brand Spec | Always | Render all scenes on pure `#FFFFFF` ground with `#171717` primary ink (`#808080` secondary). | Background reads `#FFFFFF`; contrast on primary text `>= 12:1`. |
| **`CORE-02`** | STYLE CORE | `E-A06`–`E-A11`, `E-B12`, Brand | Always | Use Hanken Grotesk across all text roles with deliberate scale/weight contrast and speech-locked reveals. | Single font family; readable at mobile Shorts scale inside safe zone. |
| **`CORE-03`** | STYLE CORE | `E-A10`, `E-A11`, `E-B14` | Conditional (emphasis) | Emphasize keywords via sweeping `#E8BC48` marker bar behind `#171717` text, `#E8BC48` SVG `trimPath` circle/arrow/underline, or prior-clause dimming. | Zero pale-yellow text directly on `#FFFFFF`; emphasis aligns with vocal stress. |
| **`CORE-04`** | STYLE CORE | `E-B05`–`E-B14` | Conditional (system/process) | Express behavioral/system concepts with clean procedural SVG diagrams, Top/Bottom split zones, and concise attached pill labels (`1–3` words). | Diagram clarifies mechanism without duplicating full kinetic headline text. |
| **`CORE-05`** | STYLE CORE | Brand Spec | Conditional (human reaction) | Use the original `#171717` line-art stickman sparingly as an expressive accent grounded on diagram/text baselines. | Stickman enhances emotional/behavioral clarity without forced constant motion. |
| **`CORE-06`** | STYLE CORE | `E-A04`, `E-A05`, `E-B14` | Conditional (transitions) | Connect beats via smooth 2D camera pans (`0.30–0.45s`), slot swaps, or persistent vector element anchors. | Transitions resolve cleanly with zero single-frame pops or dead gaps. |
| **`CORE-07`** | STYLE CORE | Brand Tech Spec | Always | Build exclusively with deterministic React + SVG + Remotion + FFmpeg; zero 3D, zero raster collages, zero RGB split. | Deterministic `frameIndex / 30` output; lightweight dependency footprint. |
| **`ADAPT-01`** | STYLE ADAPTIVE | `E-B05`–`E-B17` | Always | Alternate layout patterns (Solo Center, Top/Bottom Split, Stack, Causal Flow) to match beat purpose. | Consecutive scenes avoid repetitive identical static layouts. |
| **`ADAPT-02`** | STYLE ADAPTIVE | `E-A03`, `E-B03` | Always | Pace beat durations (`1.5s–6.5s`) from measured VO clauses or silent reading time. | Viewer can read every sentence and diagram label comfortably. |
| **`ADAPT-03`** | STYLE ADAPTIVE | `E-B05` | Optional/Adaptive | Include faint (`5%` `#171717`) localized drafting grid behind schematic/system beats when helpful. | Grid stays subtle and never lowers text contrast. |
| **`ADAPT-04`** | STYLE ADAPTIVE | Shorts Spec | Always | Keep all active elements inside `x: 80–960, y: 220–1520` safe bounds (`1080×1920`). | Zero clipping under YouTube Shorts UI overlays. |
| **`CONTENT-01`** | CONTENT SPECIFIC | `E-A07`–`E-A12` | **Forbidden** | Exclude REF-A script (*"Time is expensive..."*), William Penn quote, photoreal hourglass, road, and `@burzaev_studio`. | Zero REF-A copy, props, or branding present. |
| **`CONTENT-02`** | CONTENT SPECIFIC | `E-B05`–`E-B19` | **Forbidden** | Exclude REF-B script (*"AI in Industries: Healthcare"*), Hinglish phrasing, halftone cutouts, Instagram card, and `Alea` logo. | Zero REF-B copy, cutouts, or branding present. |
| **`CONTENT-03`** | CONTENT SPECIFIC | `E-B10`, `E-B12` | **Forbidden** | Exclude RGB chromatic aberration split, gray vignette `#E4E4E4`, and acid-yellow `#E0E010` palette. | Clean `#FFFFFF`/`#171717`/`#E8BC48` editorial finish. |
| **`CONTENT-04`** | CONTENT SPECIFIC | `E-A04`–`06`, `E-B04` | **Forbidden** | Exclude exact beat counts or fixed shot sequences from either reference. | Beat structure derives organically from new topic. |
| **`OPT-01`** | OPTIONAL | `E-A08` | Selective occlusion | Optional clean 2D vector depth occlusion (e.g., minimalist magnifier or card edge passing over text). | Enhances depth cleanly without 3D shaders. |
| **`OPT-02`** | OPTIONAL | `E-B05` | System beats | Localized radial-faded hairline drafting grid (`4–6%` opacity) behind analytical diagrams. | Reinforces systemic mood without noise. |
| **`OPT-03`** | OPTIONAL | `E-A03`, `E-B03` | Audio present | Subtle procedural click/whoosh/marker SFX aligned to highlights and transitions + light ducked BGM. | Enhances rhythm without masking VO clarity. |
| **`OPT-04`** | OPTIONAL | `E-B17` | Summary beat | 2- or 3-pillar closing synthesis diagram (`Cause → Mechanism → Shift`). | Consolidates takeaway cleanly before final CTA/hold. |

### 14.2 Style Binding Record Template
```yaml
style_binding_record:
  style_id: "STYLE-UL-001"
  style_version: "1.0-draft"
  style_status: "DRAFT — PENDING USER APPROVAL"
  adaptation_completeness: "<FULL | PARTIAL — note omitted conditional traits>"
  applicable_core_rules: ["CORE-01", "CORE-02", "CORE-03", "CORE-04", "CORE-05", "CORE-06", "CORE-07"]
  adaptive_choices:
    format: "9:16 (1080x1920 @ 30fps)"
    palette: ["#FFFFFF", "#171717", "#808080", "#E8BC48"]
    font: "Hanken Grotesk"
    layout_mix: ["<Solo | Split | Stack | CausalFlow>"]
    stickman_role: "<expressive accent in beats X, Y | omitted>"
    pacing_driver: "<measured English VO cues | silent reading hold>"
  content_exclusions_verified: ["CONTENT-01", "CONTENT-02", "CONTENT-03", "CONTENT-04"]
  selected_optional_techniques: ["<OPT-01..04 or NONE>"]
  evidence_and_status_note: "Synthesized from REF-A & REF-B; implementation_status: untested."
```

### 14.3 Cross-Context Adaptations (Topic-Agnostic Proof)
1. **Context A — Cognitive Bias Explainer (*"Why You Overestimate Busy People"*, 45s VO + Stickman Accent):**
   - Uses Solo Center typewriter hook (`CORE-02`, `CORE-03` `#E8BC48` highlight) → Top/Bottom Split comparing two stickman postures (`hurried stack` vs. `calm output`, `CORE-04`, `CORE-05`) → Causal Flow diagram with attached labels (`Signal` → `Noise` → `Judgment`) → Focus-dimmed punchline with `#E8BC48` oval (`CORE-03`, `CORE-06`).
2. **Context B — Invisible Digital System (*"How Infinite Feeds Hijack Stopping Cues"*, 35s VO, Minimal Stickman):**
   - Uses Vertical Stack diagram (`Page End` → `No Break` → `Auto-Next`, `CORE-04`) + localized faint drafting grid (`OPT-02`) + 2D camera pan linking nodes (`CORE-06`); stickman appears only in the opening and closing beats as a compact posture cue (`CORE-05`).
3. **Context C — Silent / Ambient Micro-Insight (*"The Paradox of Choice in 20 Seconds"*, No VO, No Stickman):**
   - Characterless partial adaptation (`CORE-05` omitted, documented in Binding Record). Uses extended `4s–5s` reading holds (`ADAPT-02`), expanding pill options (`3 → 24 options`) compressing into decision paralysis diagram (`CORE-04`), resolved via clean `#E8BC48` highlight bar (`CORE-03`).

---

## MODULE 15 — ANTI-PATTERNS & ORIGINALITY

1. **No Halftone Raster Cutouts or Torn-Paper Collage (`CONTENT-02`):** Do not import AI/stock engraved photos to imitate REF-B; keep 100% crisp SVG line-art.
2. **No RGB Chromatic Split (`CONTENT-03`):** Never apply cyan/magenta edge aberration to Hanken Grotesk text or stickman strokes.
3. **No Low-Contrast Yellow Text on White (`E-A05` defect):** Never render `#E8BC48` body/headline glyphs directly onto `#FFFFFF`.
4. **No Headline-to-Diagram Copy Duplication (`E-B08` defect):** Diagrams carry short structural labels (`1–3` words), never a second copy of the kinetic headline.
5. **No Over-Animated Stickman Mascot:** Never force the stickman to walk, wave, or lip-sync in every frame; preserve its role as restrained behavioral punctuation.
6. **No Redundant Bottom Captions:** Do not overlay burned-in TikTok captions over an already kinetic-type-led composition.
7. **No 3D Meshes or Heavy Blur Passes:** Avoid Three.js/WebGL or per-frame Gaussian motion blur unless strictly justified and verified lightweight.

---

## MODULE 16 — QC, PROOF OF CONCEPT & VALIDATION PLAN

### 16.1 Acceptance QC Matrix (`PASS` / `FAIL` / `N/A` / `UNVERIFIED`)
- `QC-01`: Pure `#FFFFFF` canvas, `#171717` ink, Hanken Grotesk verified loaded (no unannounced fallback).
- `QC-02`: All text/diagrams/stickman moving bounds remain within `x: 80–960, y: 220–1520`.
- `QC-03`: `#E8BC48` marks used strictly for highlights/strokes/accents with high contrast behind `#171717` text.
- `QC-04`: Zero copy duplication between kinetic headlines and diagram pill labels.
- `QC-05`: Transitions (`0.25–0.45s`) smooth with zero dead frames or single-frame pops.
- `QC-06`: *(If stickman used)* Clean grounded contacts, minimal expressive face, restrained motion; else `N/A`.
- `QC-07`: *(If VO/audio used)* Measured audio duration matches timeline; sync cues verified within `<= ±100ms`.
- `QC-08`: Final encoded `.mp4` (`1080×1920`, `30 fps`, `yuv420p`) verified via `ffprobe` + extracted start/mid/transition/end PNG frames.

### 16.2 Future Separately Authorized PoC Plan *(Not Executed)*
- **Scope (after user approval of `STYLE-UL-001`):** `25–30s` original Unseen Logic Short (`1080×1920`, `30 fps`, React + SVG + Remotion + FFmpeg) exercising all 4 layout modes, `#E8BC48` highlight + `trimPath` oval, attached-label SVG diagram, and `1–2` expressive stickman accent beats.
- **Current Status:** **`UNTESTED`** (`implementation_status: untested`).

---

## MODULE 17 — EVIDENCE, LIMITATIONS, UNRESOLVED QUESTIONS & REFINEMENT RECOMMENDATIONS

### 17.1 Traceability & Tools Used
- **REF-A Evidence:** `E-A01`–`E-A13` in [REF_A_STYLE_ANALYSIS.md](REF_A_STYLE_ANALYSIS.md) (based on `ffprobe`, `ffmpeg` contact sheets at 2/4/6 fps, full-res PNGs, audio waveform/volume/silence stats, PIL color sampling, direct audio playback).
- **REF-B Evidence:** `E-B01`–`E-B20` in [REF_B_STYLE_ANALYSIS.md](REF_B_STYLE_ANALYSIS.md) (based on `ffprobe`, `ffmpeg` 1 fps 64-tile contact sheet + dense transition strips + 14 full-res PNGs, audio waveform/volume stats, PIL color sampling, direct audio playback).
- **Synthesis Analysis:** [DUAL_REFERENCE_COMPARISON.md](DUAL_REFERENCE_COMPARISON.md).

### 17.2 Analysis Limitations `[OBSERVED / UNVERIFIED]`
1. **Compressed Social Re-Encodes (`720×1280` H.264 `yuv420p`):** Exact pre-compression hex codes, exact commercial font family names, and exact authoring software/plugins used by `@burzaev_studio` and `Alea IT Solutions` remain **`[UNVERIFIED]`**.
2. **Mixed Audio Tracks:** Neither reference provides isolated VO, BGM, and SFX stems; individual SFX timing beneath music/VO is inferred visually + audibly from the mixed stereo track.
3. **Sample Size:** Two reference videos (`12.83s` + `63.83s`) establish strong visual/structural patterns, not universal rules for all educational topics.
4. **Untested Target Synthesis:** `STYLE-UL-001` combines REF-A and REF-B principles with Unseen Logic's original stickman; actual visual cohesion and render speed in Remotion remain **`UNTESTED`** until a separately authorized PoC is rendered.

### 17.3 Unresolved Questions for User Approval
1. **Drafting Grid (`OPT-02`):** Should the subtle `5%` localized `#171717` drafting grid be enabled by default on diagram/system scenes, or kept strictly optional (`off` by default) to preserve pure `#FFFFFF` minimalism?
2. **Hanken Grotesk Weight Pairing:** Confirm preferred hierarchy—`Medium (500)` base + `ExtraBold (800)` emphasis (matching REF-B punch) vs. `Regular (400)` + `SemiBold (600)` (closer to REF-A restraint)?
3. **Stickman Stroke Weight & Presence:** Confirm whether the stickman may interact with `#E8BC48` elements directly (e.g., holding/pushing an `#E8BC48` highlight block) or stay strictly `#171717` line-art beside diagrams.
4. **Audio Polish:** Should future `STYLE-UL-001` productions include subtle procedural UI/marker SFX by default (`OPT-03`), or pure VO-only / VO + minimal ambient pad?
5. **Style Library Promotion:** Upon approval, confirm whether to promote `STYLE-UL-001` into `ANIMATION_PRODUCTION/STYLE_LIBRARY/` alongside `STYLE-001`–`STYLE-003` (or keep a separate Unseen Logic namespace).

### 17.4 Recommendations for Refining the Style Before/During PoC
- **Standardize Motion Timing Tokens:** Define 3 global easing/duration constants (`FAST_POP = 7 frames`, `CAMERA_PAN = 11 frames`, `DRAW_ON = 12 frames` at `30 fps`) so every Remotion primitive shares identical kinetic feel.
- **Keep Stickman Modular:** Build `<StickmanAccent />` as a lightweight stateless pose-interpolated SVG component rather than a heavy physics/IK rig, honoring token and render efficiency.
- **Audit First PoC at Mobile Viewing Size:** Inspect the rendered `1080×1920` PoC scaled down to phone-preview size (`~360px` wide) to ensure attached diagram labels (`24–32px`) and `#E8BC48` highlights remain crisp and uncrowded.
