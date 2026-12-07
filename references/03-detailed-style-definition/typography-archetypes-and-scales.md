# Typography Archetypes, Modular Scales, and CJK Rules (Index)

Typography encodes hierarchy, rhythm, and brand voice across screen and print. Select a Typography System below, then **read its Tier-2 deep-dive file** under `typography/`.

---

## 1. Modular Scale Equation (Bringhurst 1992; Utopia.fyi)
Given base body size $f_0$ (Web: $16\text{ px}$; Print: $9 - 11\text{ pt}$) and scale ratio $r$:

$$f_n = f_0 \cdot r^n, \quad n \in \{-2, -1, 0, 1, 2, 3, 4, 5\}$$

---

## 2. Master Selection Index (34 Typography Systems & Techniques)

| Typography System / Technique | Pairing / Focus | Scale Ratio $r$ | When to Choose | Deep-Dive Reference |
| :--- | :--- | :--- | :--- | :--- |
| **Neo-Grotesque System** | Single Sans family | $1.200 - 1.250$ | Neutral SaaS, productivity apps, clean UI | [typography/neo-grotesque-system/index.md](typography/neo-grotesque-system/index.md) |
| **Editorial Serif Contrast** | High-contrast Serif + Sans | $1.333 - 1.414$ | Publications, luxury, storytelling, print | [typography/editorial-serif-contrast/index.md](typography/editorial-serif-contrast/index.md) |
| **Swiss Objective** | Tight Grotesque + Mono | $1.250 - 1.500$ | Architecture, portfolios, technical posters | [typography/swiss-objective/index.md](typography/swiss-objective/index.md) |
| **Technical / Developer Mono** | Geometric Sans + Mono | $1.125 - 1.200$ | DevTools, CLIs, APIs, dashboards | [typography/technical-developer-mono/index.md](typography/technical-developer-mono/index.md) |
| **Humanist Warm** | Humanist Sans / Rounded | $1.200 - 1.250$ | Healthcare, education, approachable consumer | [typography/humanist-warm/index.md](typography/humanist-warm/index.md) |
| **CJK & Multilingual** | *Kinsoku* + *Kihon-hanmen* | $1.200 - 1.333$ | Japanese/CJK horizontal (*Yokogaki*) & vertical (*Tategaki*) | [typography/cjk-multilingual-typesetting/index.md](typography/cjk-multilingual-typesetting/index.md) |
| **Japanese Vertical Tategaki** | Vertical-RL + *Kinsoku* | $1.200 - 1.333$ | Vertical Japanese prose, editorial spreads, cultural layouts | [typography/japanese-vertical-tategaki/index.md](typography/japanese-vertical-tategaki/index.md) |
| **CJK-Latin Mixed Optical Balance** | Optical scale + *Aki* spacing | $1.200 - 1.250$ | Bilingual CJK/Latin UIs, technical docs, mixed inline runs | [typography/cjk-latin-mixed-optical-balance/index.md](typography/cjk-latin-mixed-optical-balance/index.md) |
| **Oversized Display Poster** | Monumental viewport-scaled type | $1.414 - 1.618$ | Hero banners, exhibition posters, editorial covers | [typography/oversized-display-poster/index.md](typography/oversized-display-poster/index.md) |
| **Condensed & Compressed Headline** | Narrow `wdth` + all-caps | $1.333 - 1.500$ | Tabloid mastheads, tickers, narrow mobile heroes | [typography/condensed-compressed-headline/index.md](typography/condensed-compressed-headline/index.md) |
| **Variable Font Axis Choreography** | `wght`, `wdth`, `opsz` interpolation | Dynamic | Responsive or scroll-driven continuous axis tuning | [typography/variable-font-axis-choreography/index.md](typography/variable-font-axis-choreography/index.md) |
| **Kinetic & Animated Typography** | Staggered motion + reduced-motion | $1.250 - 1.414$ | Expressive reveals, state transitions, motion-led heroes | [typography/kinetic-animated-typography/index.md](typography/kinetic-animated-typography/index.md) |
| **Geometric Sans Constructivist** | Compass-built Sans + wide caps | $1.333 - 1.618$ | Architectural grids, modernist posters, studio portfolios | [typography/geometric-sans-constructivist/index.md](typography/geometric-sans-constructivist/index.md) |
| **Slab Serif Industrial** | Heavy Slab + sturdy Sans | $1.250 - 1.414$ | Engineering, hardware, journalism, industrial craft | [typography/slab-serif-industrial/index.md](typography/slab-serif-industrial/index.md) |
| **Renaissance Old-Style Serif** | Bracketed Serif + oldstyle figs | $1.200 - 1.333$ | Long-form books, essays, sustained literary reading | [typography/renaissance-old-style-serif/index.md](typography/renaissance-old-style-serif/index.md) |
| **Brutalist & Experimental Display** | Extreme scale jump + raw Mono/Sans | $2.500 - 6.000$ | Avant-garde, anti-ornamental, high-tension layouts | [typography/brutalist-experimental-display/index.md](typography/brutalist-experimental-display/index.md) |
| **Dense Tabular & Numeric UI** | `tnum` + `lnum` + `zero` | $1.125 - 1.200$ | Financial ledgers, trading terminals, telemetry tables | [typography/dense-tabular-numeric-ui/index.md](typography/dense-tabular-numeric-ui/index.md) |
| **Modular Ratio & Musical Scale** | Geometric interval progression | $1.125 - 1.618$ | Systematic multi-level type hierarchies | [typography/modular-ratio-musical-scale/index.md](typography/modular-ratio-musical-scale/index.md) |
| **Fluid Viewport Clamp Type** | Linear `clamp()` interpolation | Continuous | Smooth responsive scaling without breakpoint jumps | [typography/fluid-viewport-clamp-type/index.md](typography/fluid-viewport-clamp-type/index.md) |
| **Micro-Label & Overline Metadata** | Wide-tracked uppercase micro | $1.000 - 1.125$ | Eyebrows, badges, timestamps, status tags | [typography/micro-label-and-overline-metadata/index.md](typography/micro-label-and-overline-metadata/index.md) |
| **Words-in-Freedom Radial Scatter** | Centrifugal polar dispersion | $1.200 - 2.400$ | Acoustic posters, non-linear expressive layouts | [typography/words-in-freedom-radial-scatter/index.md](typography/words-in-freedom-radial-scatter/index.md) |
| **Ransom Cutout Mixed-Font** | Heterogeneous glyph scraps | $1.000 - 1.333$ | Zines, punk ephemera, collage titles | [typography/ransom-cutout-mixed-font/index.md](typography/ransom-cutout-mixed-font/index.md) |
| **Stepped & Tilted Baseline Type** | Staircase + oblique baseline | $1.250 - 1.500$ | Campaign posters, diagonal section dividers | [typography/stepped-and-tilted-baseline-type/index.md](typography/stepped-and-tilted-baseline-type/index.md) |
| **Calligraphic Brush Cover Lettering** | Broad-nib / pressure taper | $1.333 - 1.618$ | Editorial covers, cultural titles, artisanal packaging | [typography/calligraphic-brush-cover-lettering/index.md](typography/calligraphic-brush-cover-lettering/index.md) |
| **Liquid Melted Distorted Display** | Viscous wave + drip warp | $1.414 - 2.000$ | Surreal display headers, music & festival posters | [typography/liquid-melted-distorted-display/index.md](typography/liquid-melted-distorted-display/index.md) |
| **Modular Bitmap Pixel Typeface** | Integer-locked raster grid | $1.000 - 2.000$ | Retro computing UIs, LED signage, pixel-art HUDs | [typography/modular-bitmap-pixel-typeface/index.md](typography/modular-bitmap-pixel-typeface/index.md) |
| **Concrete Spatial Pattern Poetry** | Silhouette character lattice | $1.000 - 1.125$ | Visual poetry, typographic diagrams, figure-ground art | [typography/concrete-spatial-pattern-poetry/index.md](typography/concrete-spatial-pattern-poetry/index.md) |
| **Multi-Layer Discourse Annotated Type** | Polyphonic z-strata tracks | $1.200 - 1.414$ | Critical essays, parallel glosses, annotated spreads | [typography/multi-layer-discourse-annotated-type/index.md](typography/multi-layer-discourse-annotated-type/index.md) |
| **Gothic Condensed Editorial Headline** | Narrow `wdth` + tall x-height | $1.333 - 1.618$ | Multi-column mastheads, high-density editorial titles | [typography/gothic-condensed-editorial-headline/index.md](typography/gothic-condensed-editorial-headline/index.md) |
| **Chrome Inflated 3D Bubble Type** | SDF dome + specular chrome | $1.414 - 2.500$ | Volumetric hero graphics, metallic 3D lettering | [typography/chrome-inflated-3d-bubble-type/index.md](typography/chrome-inflated-3d-bubble-type/index.md) |
| **Uppercase Italic Polemic Banner** | Oblique all-caps block | $1.250 - 1.500$ | Manifesto banners, urgent callouts, street posters | [typography/uppercase-italic-polemic-banner/index.md](typography/uppercase-italic-polemic-banner/index.md) |
| **Hand-Scratched Jitter Title Type** | Stepped line-boil vertices | $1.333 - 2.000$ | Etched film titles, analog kinetic headings | [typography/hand-scratched-jitter-title-type/index.md](typography/hand-scratched-jitter-title-type/index.md) |
| **Universal Lowercase Geometric Sans** | Single-case monolinear Sans | $1.200 - 1.333$ | Rationalist systems, minimalist modernist identities | [typography/universal-lowercase-geometric-sans/index.md](typography/universal-lowercase-geometric-sans/index.md) |
| **Retro Rounded Kawaii Pop Type** | Soft terminals + sticker outline | $1.250 - 1.500$ | Pop packaging, playful hero titles, character UIs | [typography/retro-rounded-kawaii-pop-type/index.md](typography/retro-rounded-kawaii-pop-type/index.md) |

---

## Grounded References & Standards
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (45–75 ch measure, 66 ch ideal).
- **W3C**, *JLREQ: Requirements for Japanese Text Layout* (*kihon-hanmen*, *kinsoku shori*, *yakumono*).
- **Utopia.fyi**, Fluid responsive type & space scale interpolation.

## 3. Typography Divergence Protocol (Phase 2)
When generating Phase 2 rough proposals, assign **distinct typographic postures** across candidates (never repeat the same sans-only stack on all 4 proposals):
```text
function assign_distinct_type_postures(k = 4):
  pools = ["Editorial Serif", "Neo-Grotesque", "Technical Mono", "Geometric Constructivist", "Vertical / CJK"]
  return host_runtime_sample_without_replacement(pools, k)
```

## 4. Procedural Modular Scale Generator
```text
function build_type_scale(f0 = 16, r = 1.250):
  return { n: round(f0 * (r ** n), 2) for n in range(-2, 6) }
```
