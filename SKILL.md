---
name: design-simodake-work
description: >
  Comprehensive, 5-phase, phase-gated design skill for both Web/Digital and Print/Brand projects.
  Progresses from abstract verbalization (Phase 1: Concept), rough visual competition (Phase 2: 3-5
  divergent concepts), detailed site-wide style definition (Phase 3: Style), page & asset production
  (Phase 4: Page Design), and repository-adaptive export (Phase 5: Export). Grounded in Double
  Diamond, Style Tiles, PURE, KLM/GOMS, HEART, SUS/UMUX-Lite, WCAG 2.2, APCA, and Core Web Vitals.
---

# Web & Print Design Skill

## Execution Protocol (5-Phase Gates)

- **Phases**: **Phase 1: Concept (コンセプト)** $\rightarrow$ **Phase 2: Rough Visuals (ラフビジュアル: 3–5 proposals)** $\rightarrow$ **Phase 3: Style (スタイル: 4 proposals)** $\rightarrow$ **Phase 4: Page Design (ページデザイン)** $\rightarrow$ **Phase 5: Export**.
- **Copyright & Trademark Hygiene**: Define and pitch every visual direction, surface, typography, and component using **generalized design terminology**—never use commercial brand names or "Brand-X style / 〇〇風" phrasing.
- **Frameless-First Containment**: Separate content groups by whitespace, typography, and full-bleed tonal bands by default; avoid wrapping every section in card borders.
- **Default Conventions (Never Ask—Apply Automatically)**:
  - **Web**: Mobile-first RWD, WCAG 2.2 AA & APCA ($|L^c| \ge 75$ body / $\ge 45$ UI), Core Web Vitals Good ($\text{LCP} \le 2.5\text{ s}$, $\text{INP} \le 200\text{ ms}$, $\text{CLS} \le 0.10$), full keyboard navigation, `reduced-motion` fallback.
  - **Print**: $3\text{ mm}$ bleed, $\ge 5\text{ mm}$ safe zone, $\ge 300\text{ ppi}$, CMYK $\text{TAC} \le 300\%$.

### Universal Gate Loop (Mandatory for Every Phase 1–4)

1. **Automatic State Initialization**:
   - Load `.simodake-design/design-state.json` if it exists; otherwise **create `.simodake-design/design-state.json` automatically without asking**, conforming to [design-state-schema.md](references/01-inception-and-strategy/design-state-schema.md).
   - When `.simodake-design/` is newly created inside a Git repository, suggest adding `.simodake-design/` to `.gitignore` so temporary previews and session state stay untracked.
2. **Mechanical Divergence Lottery (Mandatory in Phase 2 & Phase 3)**:
   - **Phase 2**: Before loading Tier-2 files or writing any HTML, execute the sequential Mode 1–4 host-runtime lottery (`shuf` / Python `random` / PowerShell) in [multi-concept-divergence-protocol.md](references/02-rough-visual-competition/multi-concept-divergence-protocol.md) across the **96 representative styles (12 Families × 8)** in [visual-direction-archetypes.md](references/02-rough-visual-competition/visual-direction-archetypes.md) (excluding `shownStyles`) and the remaining 5 layers. When presenting the proposals in chat, explicitly state **which representative style (and family)** was selected for each proposal, and explain **for each of the 6 layers** what was selected, how it was selected (curated vs. lottery / Style Precedence), and why, in natural designer language.
   - **Phase 3**: Lock the selected Phase 2 Style, then execute [phase-3-divergence-protocol.md](references/03-detailed-style-definition/phase-3-divergence-protocol.md) via host-runtime lottery across the 4 finishing layers (excluding `shown_palettes`) to produce 4 detailed style-sheet proposals. When presenting the proposals in chat, explicitly state **the locked Phase 2 representative style**, and explain **for each proposal and each of the 4 finishing layers** what was selected, how it was selected (curated vs. lottery / locked style constraints), and why, in natural designer language.
3. **Tier-2 Deep-Dive Loading Rule**:
   - Before generating any visual preview, **you MUST read the Tier-2 deep-dive reference files** for every selected Brand Archetype, Visual Style, Color System, Typography Pairing, Tone/Copy Archetype, Logo, UI Component, Page Layout, Vector, DataViz, Illustration, or Photography genre.
3. **Compact, High-Signal Alignment (Max 2–3 Questions Per Turn)**:
   - Keep each user turn lightweight (**at most 2–3 high-impact questions**). Never ask redundant questions or self-evident baselines, and always state each question's **downstream impact**.
4. **Silent Internal Rubric Check**:
   - Evaluate the phase output against its `phase-*-evaluation-rubric.md` **internally** until the Gate Pass Threshold is met. **Do NOT display numeric rubric scores** unless explicitly requested.
5. **Pure Visual Preview + Local HTTP Server + Double-Click Annotation Beacon**:
   - Save visual previews (HTML / SVG, plus `image-generator` when photographic/illustrative mockups are needed) under `.simodake-design/preview/<session-summary-slug>/`.
   - **Auto-start Local HTTP Server**: If Python (`http.server`) or Node is available, start (or reuse) a background HTTP server serving `.simodake-design/preview/<session-summary-slug>/` and share the `http://localhost:<port>/...` URL.
   - **Zero Intrusive Controls**: NEVER embed `<input>`, `<textarea>`, `<select>`, sliders, or control sidebars into the preview canvas. Render every preview as a clean, pure finished design.
   - **Multiple Patterns (`?variant=` or Separate HTMLs)**: Serve multiple variants as distinct HTML files or `?variant=<id>` URLs and list all options in chat.
   - **Designer-Friendly Language (No Internal Jargon)**: Never expose internal/academic jargon (e.g., "ブランドアーキタイプ", "競合クリシェ回避", "CoC自動適用", raw APCA formulas) in user-facing chat or previews; translate into natural designer vocabulary.
   - **Product-Only Previews (No Skill Meta-Content)**: Never include skill explanations (such as a 4/5-phase workflow roadmap) inside user-facing previews; focus 100% on the user's actual product.
   - **Shared `/__feedback-beacon.js` on ALL Pages (Including Every Child Page)**: Serve a shared `/__feedback-beacon.js` from the local HTTP preview server and embed `<script src="/__feedback-beacon.js"></script>` in **every generated HTML file** (parent AND child/sub pages).
     - No Submit button: auto-send silently on `input` debounce + `change` (no "saved" status text); keep the dialog open.
     - Include a **Cancel (`キャンセル`)** button that sends `action=cancel` to the server, clears the note, and removes any pin.
     - Clicking outside the dialog collapses it into a **tiny pin** near the annotated element (clicking the pin re-opens the note).
   - **Mandatory HTML Comment Provenance & Technique Recording**:
     - Document exact `references/...` files used and mathematical/programmatic parameters inside `<!-- ... -->`.
     - Record target-scoped `directives` (`target`, `apply`, optional `selector`/`note`) in `.simodake-design/design-state.json` using `@<skill-relative-dir>(param=value, ...)` shorthands (e.g. `@references/02-rough-visual-competition/styles/neo-brutalism(border_px=3)`), `{ technique, params?, note? }` objects, or plain prose without `@`, and mirror applied techniques in `<!-- ... -->` provenance comments. **Never abbreviate `@references/` paths with `...` — always write the full skill-root-relative path.**
6. **Hard Gate & Natural Review Flow**:
   - End every phase preview by telling the user they can **double-click any element** to leave a note, and asking **「レビューが終わったら教えてください」** (never "承認をお知らせください").
   - When the user replies, check feedback and explicitly ask whether to **revise & re-review** or **proceed to the next phase** before updating `.simodake-design/design-state.json`.
   - **Phase 4 Optional PNG Visual Self-Check**: Present the Phase 4 preview URLs first, and simultaneously ask **「AI側でもPNGで視覚チェックして改善点を探しますか？」**. If the user agrees, capture PNGs via headless browser and inspect them with `read_file` to catch layout/clipping/contrast flaws.

---

## Inter-Component Layout Primitives (Always-On Cheat Sheet)

Compose components using intrinsic, container-aware primitives (*Every Layout*, *Intrinsic Web Design*, *OOCSS Media Object*):

| Primitive | Composition Role | Key Rule / Threshold | Deep-Dive |
| :--- | :--- | :--- | :--- |
| **Stack / Box / Center** | Vertical rhythm, padded surface, measure cap | $g_{\text{intra}} \le p_{\text{box}}$; $W \le 65\text{ ch}$ ($40\text{ CJK}$) | [stack](references/00-layout-primitives/stack/index.md), [box](references/00-layout-primitives/box/index.md), [center](references/00-layout-primitives/center/index.md) |
| **Cluster / Sidebar / Switcher / Media Object** | Inline wrap, 2-col collapse, axis flip, icon+text row | Collapse Sidebar when $W_{\text{main}} < 50\%$ | [cluster](references/00-layout-primitives/cluster/index.md), [sidebar](references/00-layout-primitives/sidebar/index.md), [switcher](references/00-layout-primitives/switcher/index.md), [media-object](references/00-layout-primitives/media-object/index.md) |
| **Grid / Reel / Cover** | Auto-wrapping matrix, scroll-snap strip, `100dvh` hero | $C = \max(1, \lfloor (W+g)/(W_{\min}+g) \rfloor)$ | [grid](references/00-layout-primitives/grid/index.md), [reel](references/00-layout-primitives/reel/index.md), [cover](references/00-layout-primitives/cover/index.md) |
| **Frame / Imposter / Icon** | Aspect-ratio crop, bounded overlay, cap-height icon | $\text{CLS} = 0$; $g_{\text{micro}} \in [4, 8]\text{ px}$ | [frame](references/00-layout-primitives/frame/index.md), [imposter](references/00-layout-primitives/imposter/index.md), [icon](references/00-layout-primitives/icon/index.md) |
| **Pancake / RAM / Holy Grail** | 3-row shell, `auto-fit` `minmax`, 3-col+header/footer | $H_{\text{main}} \ge H_{\text{shell}} - H_h - H_f$ | [pancake-stack](references/00-layout-primitives/pancake-stack/index.md), [ram-grid](references/00-layout-primitives/ram-grid/index.md), [holy-grail](references/00-layout-primitives/holy-grail/index.md) |
| **Tategaki / Aspect Lock / Snap / Subgrid** | Vertical flow, CLS-zero box, snap rail, aligned card shelf | $H = W \cdot r_h/r_w$; $H_{\text{row},k} = \max h_{j,k}$ | [tategaki-vertical-flow](references/00-layout-primitives/tategaki-vertical-flow/index.md), [aspect-ratio-lock-box](references/00-layout-primitives/aspect-ratio-lock-box/index.md), [scroll-snap-track](references/00-layout-primitives/scroll-snap-track/index.md), [subgrid-aligned-shelf](references/00-layout-primitives/subgrid-aligned-shelf/index.md) |

---

## Aesthetic Foundations (Cross-Phase Cheat Sheet)

| Foundation | Mathematical Principle | Key Target / Invariant | Deep-Dive |
| :--- | :--- | :--- | :--- |
| **Birkhoff & Informational Aesthetics** | $M = O / C$ & Shannon/Kolmogorov compression | High order $O$ with minimal clutter $C$ | [birkhoff-and-informational-aesthetics](references/00-aesthetics/birkhoff-and-informational-aesthetics/index.md) |
| **Berlyne–Wundt Complexity Curve** | Inverted-U hedonic arousal curve | Avoid trivial simplicity & chaos; $\epsilon \in [0.02, 0.08]$ | [berlyne-wundt-complexity-curve](references/00-aesthetics/berlyne-wundt-complexity-curve/index.md) |
| **Schmidhuber Compression Progress** | $-\frac{d}{dt}L_{\text{desc}} > 0$ ("aha" discovery) | Unified figure-ground / multi-layer meaning | [schmidhuber-compression-progress](references/00-aesthetics/schmidhuber-compression-progress/index.md) |
| **Ngo 14 Interface Measures** | Balance, Equilibrium, Symmetry, Rhythm, etc. | Composite layout harmony $\ge 0.75$ | [ngo-interface-aesthetics-14-measures](references/00-aesthetics/ngo-interface-aesthetics-14-measures/index.md) |
| **Curvature ($G^2$) & Gaussian Mass** | Lamé superellipse + $G_\sigma$ center of mass | $(\bar{x},\bar{y})$ within $\pm 3\%$ of $(0.50W, 0.485H)$ | [curvature-and-gaussian-visual-mass](references/00-aesthetics/curvature-and-gaussian-visual-mass/index.md) |
| **Gestalt Grouping Quantitative** | Proximity decay + feature similarity | $d_{\text{inter}} \ge 2.0 \cdot d_{\text{intra}}$ | [gestalt-grouping-quantitative](references/00-aesthetics/gestalt-grouping-quantitative/index.md) |
| **Color Harmony Geometry** | Perceptual OKLCH chords & $\Delta E_{\text{OK}}$ | Uniform chroma-lightness balance | [color-harmony-perceptual-geometry](references/00-aesthetics/color-harmony-perceptual-geometry/index.md) |
| **Kinematic Motion Aesthetics** | Damped harmonic oscillator ($\zeta$) | $\zeta \approx 0.78$; duration $\le 420\text{ ms}$ | [kinematic-motion-aesthetics](references/00-aesthetics/kinematic-motion-aesthetics/index.md) |
| **Canvas Partition (Cake-Cut)** | Boundary-to-boundary cuts $\Gamma_{\text{style}}$ from 8 cut families | $\mu(F_{\text{main}}) \in [0.45, 0.72]$ + $2\text{–}5$ faces under the default `partition_mode=dominant` (`modular` and `undivided` lift these bounds); `ortho` default; $25\%$ scroll continuity | [canvas-partition-hierarchy](references/00-aesthetics/canvas-partition-hierarchy/index.md) |
| **Face Capacity & Packing** | Inscribed safe rect & char/line budget | Role tiering (`Paragraph+CTA` .. `Icon-Only`); $44\text{ px}$ target check | [face-capacity-and-content-packing](references/00-aesthetics/face-capacity-and-content-packing/index.md) |
| **Geometry–Typography ($\mathcal{G}\perp\mathcal{P}\perp\mathcal{T}$)** | Decoupled unboxed text $\mathcal{T}$ vs. $\mathcal{G}, \mathcal{P}$ | `horizontal` ($0^\circ$) default; `edge_lerp` / oblique only if style requires | [geometry-typography-coupling](references/00-aesthetics/geometry-typography-coupling/index.md) |

### Layout Responsibility Map (Applies to All Phases)
**Layout** is the act of dividing the target plane into a dominant primary face and supporting faces via boundary-to-boundary cuts, then filling those faces. Four layers share the work, and references link only downward (Phase 2 → Phase 3 → Phase 4; `00-*` is linked from everywhere and links to no phase):

| Layer | Owns | Where |
| :--- | :--- | :--- |
| **Foundation** | Partition invariants and the vocabulary of 8 cut families (`ortho`, `diag`, `wedge`, `polar`, `strip`, `curve`, `tess`, `nest`); face capacity; text/geometry decoupling | [canvas-partition-hierarchy](references/00-aesthetics/canvas-partition-hierarchy/index.md), [face-capacity-and-content-packing](references/00-aesthetics/face-capacity-and-content-packing/index.md), [geometry-typography-coupling](references/00-aesthetics/geometry-typography-coupling/index.md) |
| **Phase 2 style** | The pairing of **how cuts are drawn** and **how faces are filled**, plus the **relation rules between on-screen faces** (adjacent faces first) | `## Layout Composition` in each `styles/*/index.md` |
| **Phase 3** | Coloring and surface techniques themselves | [sliced-face-fill-modes](references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes/index.md), `color-systems/*/index.md` |
| **Phase 4** | Concrete ratios and the components that fill each face | [canvas-partition-catalog.md](references/04-page-and-asset-production/canvas-partition-catalog.md), `layouts/*/index.md`, `ui-recipes/*/index.md` |

Reading order for any layout decision: the selected style's `## Layout Composition` first, then the foundation, Phase 3, and Phase 4 references that its `Cut` and `Fill` rows name. When no style is selected yet, or the selected style has no `## Layout Composition` section yet (`—` in the Master Selection Index), cut with `ortho` under the default `partition_mode=dominant` and colour adjacent faces with `adjacency_mode=strict_distinct`.

---

## 5-Phase Workflow Routing Table

### Phase 1: Inception & Strategy (`01-inception-and-strategy/`)
*When to use: Abstract verbalization of purpose, target audience, JTBD, Brand Positioning, KPIs, and IA before any visual work.*
- [discovery-and-competitive-audit.md](references/01-inception-and-strategy/discovery-and-competitive-audit.md) — CoC baselines, 2–3 question Discovery loop, Competitive Cliché Audit
- [requirements-definition-techniques.md](references/01-inception-and-strategy/requirements-definition-techniques.md) — 5W1H, As-Is/To-Be, Constraint Matrix, JTBD, Value Proposition Canvas, MoSCoW
- [design-state-schema.md](references/01-inception-and-strategy/design-state-schema.md) — JSON Schema (Draft 2020-12) for `.simodake-design/design-state.json`
- [brand-positioning-and-archetypes.md](references/01-inception-and-strategy/brand-positioning-and-archetypes.md) — Index to Brand Archetypes (`brand-archetypes/*/index.md`) & 4-axis Tone Slider
- [project-archetypes-and-kpis.md](references/01-inception-and-strategy/project-archetypes-and-kpis.md) — Web & Print project archetypes, HEART/GSM KPI mapping
- [cognitive-and-motor-laws.md](references/01-inception-and-strategy/cognitive-and-motor-laws.md) — Fitts's (MacKenzie Shannon), Hick-Hyman, Cowan (4 chunks), Tesler's, Jakob's Laws & Doherty/Nielsen thresholds
- [user-mental-models-and-ia.md](references/01-inception-and-strategy/user-mental-models-and-ia.md) — IA topologies & breadth/depth bounds
- [phase-1-evaluation-rubric.md](references/01-inception-and-strategy/phase-1-evaluation-rubric.md) — Silent internal gate rubric (Phase 1)

### Phase 2: Rough Visual Competition (`02-rough-visual-competition/`)
*When to use: Diverging into 3–5 rough, orthogonal visual directions (theme, mood, rough palette/type feel) for user selection.*
- [visual-direction-archetypes.md](references/02-rough-visual-competition/visual-direction-archetypes.md) — Index to representative Visual Styles (`styles/*/index.md`) & 8D Style Vector $\vec{V}$; defines the `## Layout Composition` format (Cut / Fill / Face Relations) that every style declares and that must be read as soon as a style is chosen
- [multi-concept-divergence-protocol.md](references/02-rough-visual-competition/multi-concept-divergence-protocol.md) — Single-round 3–5 proposals with Progressive Randomness Ramp (Proposal 1 = 100% LLM-curated $\rightarrow$ Proposals 2–5 increasing mechanical lottery across the 6 layers: Style × Containment [70% Frameless] × Density × Color × Layout × Typography), excluding `shownStyles`
- [concept-scoring-and-tradeoff-matrix.md](references/02-rough-visual-competition/concept-scoring-and-tradeoff-matrix.md) — Weighted MCDM trade-off comparison for user selection
- [phase-2-evaluation-rubric.md](references/02-rough-visual-competition/phase-2-evaluation-rubric.md) — Silent internal gate rubric (Phase 2)

### Phase 3: Detailed Style Definition (`03-detailed-style-definition/`)
*When to use: Locking the Phase 2 Visual Style and diverging into **4 detailed style-sheet proposals** (via sequential top-to-bottom Mode 1–4 evaluation across Color, Sliced-Face Fill, Typography, and Logo/UI) for user selection.*
- [phase-3-divergence-protocol.md](references/03-detailed-style-definition/phase-3-divergence-protocol.md) — 4-proposal sequential Mode 1–4 matrix for Phase 3 finishing layers (`Color` $\rightarrow$ `Face Fill` $\rightarrow$ `Typography` $\rightarrow$ `Logo & UI`)
- [global-shell-and-framing.md](references/03-detailed-style-definition/global-shell-and-framing.md) — Web Header/Footer archetypes & Print Master Page framing
- [spatial-rhythm-and-whitespace.md](references/03-detailed-style-definition/spatial-rhythm-and-whitespace.md) — Index to Spacing & Grid Systems (`spacing-and-grid-systems/*/index.md`), 4/8pt sub-grid, dual-tier scale, Fibonacci/Modulor, containment invariant
- [surfaces-and-elevation-archetypes.md](references/03-detailed-style-definition/surfaces-and-elevation-archetypes.md) — Index to Surfaces & Elevation (`surfaces-and-elevation/*/index.md`), hairlines, shadows, glass, tactile grain, concentric radii
- [responsive-and-fluid-geometry.md](references/03-detailed-style-definition/responsive-and-fluid-geometry.md) — Breakpoints, zoom-safe `clamp(rem + vw)`, container queries, print trim/bleed/safe-zone
- [color-spaces-and-archetypes.md](references/03-detailed-style-definition/color-spaces-and-archetypes.md) — Index to Color Systems (`color-systems/*/index.md`), 50–950 ramps, 6-role semantic architecture, WCAG & APCA
- [color-palette-catalog.md](references/03-detailed-style-definition/color-palette-catalog.md) — 48-Palette Catalog (8 families × 6) + Procedural OKLCH Seed-Hue Lottery
- [typography-archetypes-and-scales.md](references/03-detailed-style-definition/typography-archetypes-and-scales.md) — Index to Typography Systems (`typography/*/index.md`), modular scale $f_n = f_0 \cdot r^n$, CJK typesetting
- [copywriting-and-messaging-archetypes.md](references/03-detailed-style-definition/copywriting-and-messaging-archetypes.md) — Index to Tone & Copy guides (`tone-and-copy/*/index.md`), persuasion frameworks, microcopy, readability
- [logo-archetypes-and-geometry.md](references/03-detailed-style-definition/logo-archetypes-and-geometry.md) — Index to Logo Archetypes (`logos/*/index.md`) + [image-to-polygon-svg-workflow.md](references/03-detailed-style-definition/logos/image-to-polygon-svg-workflow.md) (end-to-end SVG logo pipeline)
- [ui-component-archetypes-and-states.md](references/03-detailed-style-definition/ui-component-archetypes-and-states.md) — Index to UI Component specs (`components/*/index.md`), 8-state FSM, WCAG 2.2 target size
- [motion-and-physics-archetypes.md](references/03-detailed-style-definition/motion-and-physics-archetypes.md) — Damped spring physics ($\zeta$), emphasized easing, `reduced-motion` safety
- [phase-3-evaluation-rubric.md](references/03-detailed-style-definition/phase-3-evaluation-rubric.md) — Silent internal gate rubric (Phase 3: WCAG 2.2 & APCA, 6-role color, 8-state FSM, motion)

### Phase 4: Page & Asset Production (`04-page-and-asset-production/`)
*When to use: Composing individual pages/spreads with concrete UI part recipes, visual emphasis techniques, copy/line-break sizing, procedural vectors/SVG filters, DataViz/cohort tables, illustrations, and local/external/LLM-generated media.*
- [layout-archetypes.md](references/04-page-and-asset-production/layout-archetypes.md) — Index to representative Web & Print layouts (`layouts/*/index.md`)
- [canvas-partition-catalog.md](references/04-page-and-asset-production/canvas-partition-catalog.md) — 48-Pattern Planar Partition Catalog (8 cut families × 6) with concrete cut ratios `P01`–`P48`
- [layout-skeleton-catalog.md](references/04-page-and-asset-production/layout-skeleton-catalog.md) — 32-Skeleton Family Catalog (8 families × 4) + Random-Seed Mathematical Layout Synthesis
- [visual-emphasis-techniques.md](references/04-page-and-asset-production/visual-emphasis-techniques.md) — Index to visual emphasis techniques (`emphasis/*/index.md`: spotlights, badges/ribbons, marker/gaze highlights)
- [section-and-ui-recipes.md](references/04-page-and-asset-production/section-and-ui-recipes.md) — Index to concrete section & app UI recipes (`ui-recipes/*/index.md`: Hero, Pricing, Comparison, FAQ, Stepper, `Cmd+K`, KPI/Empty)
- [motion-and-interaction-recipes.md](references/04-page-and-asset-production/motion-and-interaction-recipes.md) — Index to motion & interaction recipes (`motion-and-interaction/*/index.md`: parallax, scroll-scrub, view transitions, springs)
- [copy-sizing-and-line-breaks.md](references/04-page-and-asset-production/copy-sizing-and-line-breaks.md) — Slot character budgets, Japanese *bunsetsu* (BudouX/JLREQ) line breaks, font-size slot mapping
- [vector-and-procedural-assets.md](references/04-page-and-asset-production/vector-and-procedural-assets.md) — SVG vs. WebP/PNG decision matrix + Index to procedural vector & SVG filter patterns (`vectors/*/index.md`)
- [data-visualization-archetypes.md](references/04-page-and-asset-production/data-visualization-archetypes.md) — Index to DataViz charts & Cohort Retention matrices (`dataviz/*/index.md`: perceptual encoding, Cleveland–McGill, Tufte, colorblind-safe palettes)
- [illustration-archetypes.md](references/04-page-and-asset-production/illustration-archetypes.md) — Index to Illustration styles (`illustrations/*/index.md`)
- [image-sourcing-licensing-and-generation.md](references/04-page-and-asset-production/image-sourcing-licensing-and-generation.md) — Index to local/external licensing checks, Favicons/OGP, PDF/X-4 prepress, and `image-generator` briefs (`media/*/index.md`)
- [phase-4-evaluation-rubric.md](references/04-page-and-asset-production/phase-4-evaluation-rubric.md) — Silent internal gate rubric (Phase 4: PURE, KLM, CWV, PDF/X-4, Licensing, SUS/UMUX-Lite, Kohavi A/B & SRM)

### Phase 5: Design System & Export (`05-export/`)
*When to use: **Default** = build a scale-adaptive, multi-page HTML Design System (with `data-ds-*` / `aria-*` LLM markers, stack-adapted `<code>` snippets defaulting to inline-`<style>` HTML, and Phase 3 comp attached; ask output directory or default to `.simodake-design/design-system/<session-slug>/`). **Optional** = apply approved Phase 4 pages directly to the host repository.*
- [design-system-framework.md](references/05-export/design-system-framework.md) — Default HTML Design System architecture, scale-adaptive multi-page layout, LLM semantic markers (`design-system-parts/*/index.md`)
- [export-to-repository.md](references/05-export/export-to-repository.md) — Optional direct repository export, local beacon stripping, and link/asset verification
