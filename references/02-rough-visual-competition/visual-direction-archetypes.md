# Visual Direction Archetypes (Master Index & Selection Guide)

Select **3–5 orthogonal directions** across **distinct aesthetic families** in a single round using the **Progressive Randomness Ramp** (Proposal 1 = 100% LLM-curated $\\rightarrow$ Proposals 2–5 progressively drawn via host-runtime lottery across the 12 balanced families, never repeating `shownStyles`), then **read the dedicated Tier-2 deep-dive file** under `styles/*/index.md` for each chosen direction before generating previews.

---

## 8D Parametric Style Vector & Progressive Randomness Selection
$$\\vec{V} = (\\text{Whitespace},\\ \\text{Radius},\\ \\text{Border},\\ \\text{ShadowBlur},\\ \\text{Chroma},\\ \\text{TypeRatio},\\ \\text{MediaWeight},\\ \\text{MotionIntensity})$$

```text
function select_ph2_progressive(families_12, shown_styles, n_proposals = 4):
  // Proposal 1: 100% LLM-curated to Phase 1 brief
  F1 = agent_select_best_family(phase1_brief)
  S1 = agent_select_best_fit(F1.styles - shown_styles)
  chosen = [S1]

  // Proposals 2..n_proposals: progressively increase mechanical lottery across remaining families
  remaining_families = families_12 - {F1}
  for k in 2..n_proposals:
    F_k = host_runtime_lottery(remaining_families, count = 1)
    remaining_families = remaining_families - {F_k}
    S_k = host_runtime_lottery(F_k.styles - shown_styles, count = 1) if k >= 3 else agent_select_best_fit(F_k.styles - shown_styles)
    chosen.append(S_k)
  return chosen
```

---

## Layout Composition Format (Declared by Every Style)

A style is the pairing of **how cuts are drawn** and **how faces are filled**, plus the **relation rules between the faces visible on one screen**. Every `styles/*/index.md` declares this in a `## Layout Composition` section placed directly after `## Parameters`, as one table with exactly three rows. The rows state only what the style decides and point to foundation, Phase 3, and Phase 4 references for detail. **Prescriptive cut ratios (where a cut falls, track fractions, band widths to build with) are never written in a style**; they come from the Phase 4 references the `Cut` row names. Measurements observed in a sample (area shares, angles, lightness differences, each stated with its sample count) may be recorded as evidence for a rule; they describe the sample and are not values to build with.

| Row | The style states | Points to |
| :--- | :--- | :--- |
| **Cut** | One or two cut families, the angles or curvature allowed, whether cuts are visible, and the rank structure when it is not one dominant face (`partition_mode=modular` for equal-rank cells, `undivided` for no partition) | `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=..., partition_mode=...)`; ratios via `@references/04-page-and-asset-production/layouts/<slug>` or the Phase 4 partition catalog |
| **Fill** | The kind of fill for the dominant face and for supporting faces | `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=..., edge_mode=..., adjacency_mode=...)`, `color-systems/<slug>`, Phase 4 components |
| **Face Relations** | Rules for adjacent faces first, then for non-adjacent faces | Nothing; the style owns these rules |

**Cut vocabulary** (`cut_family`): `ortho`, `diag`, `wedge`, `polar`, `strip`, `curve`, `tess`, `nest`. Visibility is one of `visible rule`, `color-field edge`, `gap`, `invisible`.

**Fill vocabulary**: `solid field`, `gradient`, `photo`, `pattern`, `type only`, `void` (matching `fill_mode` values `solid_tonal`, `gradient_directed`, `photo_clip`, `pattern_hatch`, and `void_canvas`; `type only` is `void_canvas` carrying text).

**Face Relations vocabulary**:
- *Adjacent faces* ($\dim(\partial F_i \cap \partial F_j) = 1$):
  - **Boundary**: `rule` (a drawn line), `field edge` (fills meet with no line), `gap` (a strip of ground between faces), `overlap` (one face covers part of the other).
  - **Difference**: `distinct` (different fill and tone), `step` (same fill, lightness step), `shared` (same ground, told apart only by the boundary). These select `adjacency_mode` = `strict_distinct`, `tonal_step`, `shared_unified`.
  - **Alternation**: whether fills swap on every other face around a shared vertex or along a row.
  - **Junction**: `through` (cuts cross and continue) or `T-stop` (a cut ends on the cut it meets).
- *Non-adjacent faces*:
  - **Dominance**: how the dominant face outranks supporting faces (area, tone, or sole carrier of an accent).
  - **Echo**: whether a fill recurs on faces that do not touch.
  - **Balance**: `symmetric`, `asymmetric counterweight`, or `radial`.
  - **Depth order**: for overlapping faces, which face sits above.

A row whose rule could not be grounded in a source is left as `Not specified` rather than invented.

---

## Master Selection Index

`Cut Family` and `Adjacent-Face Rule` summarise each style's `## Layout Composition`; `—` marks a style whose section is not yet written. For such a style, cut with `ortho` under the default `partition_mode=dominant`, colour adjacent faces with `adjacency_mode=strict_distinct`, and take everything else from the style's own formula and algorithm; the style then places no constraint on the Containment or Layout Skeleton draw.

| Family | Archetype | Summary | $\\vec{V}$ Summary (`WS / Rad / Chroma / Media / Motion`) | Deep-Dive Reference | Cut Family | Adjacent-Face Rule |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Minimal & Editorial** | **Minimalism** | Generalized minimal & editorial visual direction | `0.55 / 4px / 0.04 / 0.25 / 0.15` | [styles/minimalism](styles/minimalism/index.md) | `ortho` (cuts mostly invisible; often no partition) | `field edge` or hairline `rule`; `shared` |
| **Minimal & Editorial** | **Editorial & Magazine** | Generalized minimal & editorial visual direction | `0.45 / 2px / 0.08 / 0.45 / 0.20` | [styles/editorial-magazine](styles/editorial-magazine/index.md) | `ortho` (cuts not drawn) | `gap` or `overlap`; `distinct` |
| **Minimal & Editorial** | **Japanese Editorial Grid** | Generalized minimal & editorial visual direction | `0.48 / 0px / 0.04 / 0.35 / 0.15` | [styles/japanese-editorial-grid](styles/japanese-editorial-grid/index.md) | `ortho` + `nest` (ruled frames) | `rule` (closed frame); `shared`, pictures `distinct` |
| **Minimal & Editorial** | **Wabi-Sabi Organic Minimal** | Generalized minimal & editorial visual direction | `0.62 / 12px / 0.04 / 0.45 / 0.15` | [styles/wabi-sabi-organic-minimal](styles/wabi-sabi-organic-minimal/index.md) | `curve` silhouettes, no partition | `field edge`; `step` |
| **Minimal & Editorial** | **Monochrome High-Contrast** | Generalized minimal & editorial visual direction | `0.44 / 0px / 0.00 / 0.40 / 0.25` | [styles/monochrome-high-contrast](styles/monochrome-high-contrast/index.md) | `ortho` (mostly invisible; often no partition) | `field edge`; `distinct` |
| **Minimal & Editorial** | **Luxury Fashion Lookbook** | Generalized minimal & editorial visual direction | `0.45 / 0px / 0.04 / 0.65 / 0.30` | [styles/luxury-fashion-lookbook](styles/luxury-fashion-lookbook/index.md) | `ortho` (vertical cuts only, or one full photograph) | `field edge`, type `overlap`; `distinct` |
| **Minimal & Editorial** | **Nocturnal Aesthetic Sleeve** | Generalized minimal & editorial visual direction | `0.36 / 0px / 0.08 / 0.55 / 0.15` | [styles/nocturnal-aesthetic-sleeve](styles/nocturnal-aesthetic-sleeve/index.md) | `strip` | `overlap` (band over cover) |
| **Minimal & Editorial** | **Expressive Calligraphic Cover** | Generalized minimal & editorial visual direction | `0.42 / 0px / 0.08 / 0.35 / 0.20` | [styles/expressive-calligraphic-cover](styles/expressive-calligraphic-cover/index.md) | — | — |
| **Structural & Grid** | **Swiss (International Typographic Style)** | Generalized structural & grid visual direction | `0.45 / 0px / 0.22 / 0.20 / 0.10` | [styles/swiss-international](styles/swiss-international/index.md) | `ortho` (may rotate as a whole) | `field edge` or `gap`; `distinct` |
| **Structural & Grid** | **Bento Modular** | Generalized structural & grid visual direction | `0.25 / 20px / 0.12 / 0.45 / 0.35` | [styles/bento-modular](styles/bento-modular/index.md) | `ortho` + `nest` | `gap`; `shared` (hairline outline), `T-stop` |
| **Structural & Grid** | **Corporate & Enterprise** | Generalized structural & grid visual direction | `0.35 / 8px / 0.12 / 0.25 / 0.20` | [styles/corporate-enterprise](styles/corporate-enterprise/index.md) | `ortho` (stacked bands) | `field edge` or hairline `rule`; `distinct` |
| **Structural & Grid** | **Archival Index** | Generalized structural & grid visual direction | `0.42 / 0px / 0.05 / 0.40 / 0.15` | [styles/archival-index](styles/archival-index/index.md) | `ortho` (one repeated module) | `gap` or `rule`; `shared` |
| **Structural & Grid** | **Newspaper Broadsheet Grid** | Generalized structural & grid visual direction | `0.24 / 0px / 0.02 / 0.35 / 0.05` | [styles/newspaper-broadsheet-grid](styles/newspaper-broadsheet-grid/index.md) | `ortho` (masthead band + ruled columns) | `rule`; `shared`, `T-stop` |
| **Structural & Grid** | **Academic & Scientific Monograph** | Generalized structural & grid visual direction | `0.48 / 0px / 0.03 / 0.25 / 0.05` | [styles/academic-scientific-monograph](styles/academic-scientific-monograph/index.md) | `ortho` (cuts invisible) | `gap` (white space only); `shared` |
| **Structural & Grid** | **Asymmetric New Typography** | Generalized structural & grid visual direction | `0.40 / 0px / 0.16 / 0.25 / 0.20` | [styles/asymmetric-new-typography](styles/asymmetric-new-typography/index.md) | `ortho` or `diag` (whole set tilted) | `field edge`, `rule` or `overlap`; `distinct` |
| **Structural & Grid** | **Archival Specimen Observation** | Generalized structural & grid visual direction | `0.34 / 0px / 0.06 / 0.45 / 0.05` | [styles/archival-specimen-observation](styles/archival-specimen-observation/index.md) | `nest` or no cut | figure outline only; `shared` |
| **Avant-Garde & Constructivist** | **Futurist Kinetic Type** | Generalized avant-garde & constructivist visual direction | `0.20 / 0px / 0.20 / 0.20 / 0.80` | [styles/futurist-kinetic-type](styles/futurist-kinetic-type/index.md) | `diag` baselines, no partition | `overlap` or `field edge`; `distinct` |
| **Avant-Garde & Constructivist** | **Vorticist Diagonal Blast** | Generalized avant-garde & constructivist visual direction | `0.22 / 0px / 0.10 / 0.25 / 0.55` | [styles/vorticist-diagonal-blast](styles/vorticist-diagonal-blast/index.md) | `diag` (many angles) | `overlap` or `field edge`; `step` |
| **Avant-Garde & Constructivist** | **Constructivist Diagonal Poster** | Generalized avant-garde & constructivist visual direction | `0.25 / 0px / 0.24 / 0.35 / 0.45` | [styles/constructivist-diagonal-poster](styles/constructivist-diagonal-poster/index.md) | `diag` or `ortho` | `overlap` or `field edge`; `distinct` |
| **Avant-Garde & Constructivist** | **Suprematist Floating Geometry** | Generalized avant-garde & constructivist visual direction | `0.55 / 0px / 0.20 / 0.15 / 0.35` | [styles/suprematist-floating-geometry](styles/suprematist-floating-geometry/index.md) | `nest` (frames free to rotate) | `gap` with `overlap`; `distinct` |
| **Avant-Garde & Constructivist** | **Neoplastic Primary Grid** | Generalized avant-garde & constructivist visual direction | `0.38 / 0px / 0.24 / 0.10 / 0.15` | [styles/neoplastic-primary-grid](styles/neoplastic-primary-grid/index.md) | `ortho` | `rule` or `field edge`; `distinct` (neutral cells `shared`) |
| **Avant-Garde & Constructivist** | **Central Euro Typophoto** | Generalized avant-garde & constructivist visual direction | `0.30 / 0px / 0.14 / 0.50 / 0.30` | [styles/central-euro-typophoto](styles/central-euro-typophoto/index.md) | `ortho`, often no partition | `overlap` or `field edge`; `distinct` |
| **Avant-Garde & Constructivist** | **Prewar Tokyo Constructivist** | Generalized avant-garde & constructivist visual direction | `0.26 / 0px / 0.22 / 0.35 / 0.40` | [styles/prewar-tokyo-constructivist](styles/prewar-tokyo-constructivist/index.md) | `ortho`, mostly no partition | `field edge` or `overlap`; `distinct` |
| **Avant-Garde & Constructivist** | **Concrete Spatial Poetry** | Generalized avant-garde & constructivist visual direction | `0.62 / 0px / 0.04 / 0.05 / 0.25` | [styles/concrete-spatial-poetry](styles/concrete-spatial-poetry/index.md) | `ortho` lattice, no partition | no adjacent faces; `shared` |
| **Tactile & Craft** | **Neumorphism (Soft Extruded UI)** | Generalized tactile & craft visual direction | `0.34 / 18px / 0.04 / 0.25 / 0.30` | [styles/neumorphism-soft-ui](styles/neumorphism-soft-ui/index.md) | `nest` (on undrawn `ortho`) | `gap` (shadow pair); `shared` |
| **Tactile & Craft** | **Organic & Claymorphic** | Generalized tactile & craft visual direction | `0.38 / 24px / 0.12 / 0.40 / 0.45` | [styles/organic-claymorphic](styles/organic-claymorphic/index.md) | `nest` | `field edge` softened by shadow, `overlap` or `gap`; `distinct` |
| **Tactile & Craft** | **Tactile Material Realism** | Generalized tactile & craft visual direction | `0.32 / 12px / 0.05 / 0.50 / 0.45` | [styles/tactile-material-realism](styles/tactile-material-realism/index.md) | `ortho` + `nest` | `field edge` or `rule`; `step` / `shared` |
| **Tactile & Craft** | **Industrial Hardware Tactile** | Generalized tactile & craft visual direction | `0.30 / 6px / 0.16 / 0.30 / 0.30` | [styles/industrial-hardware-tactile](styles/industrial-hardware-tactile/index.md) | `strip` on `ortho` | `rule` or `field edge`; `shared` / `step` |
| **Tactile & Craft** | **Warm Craft & Artisan Shop** | Generalized tactile & craft visual direction | `0.44 / 0px / 0.09 / 0.60 / 0.20` | [styles/warm-craft-artisan-shop](styles/warm-craft-artisan-shop/index.md) | `ortho` (stacked bands) | `field edge`; `distinct` |
| **Tactile & Craft** | **Hand-Drawn & Scrapbook / Collage** | Generalized tactile & craft visual direction | `0.25 / 2px / 0.18 / 0.65 / 0.35` | [styles/hand-drawn-collage](styles/hand-drawn-collage/index.md) | `nest` (free placement) | `overlap` or `gap`; `distinct` |
| **Tactile & Craft** | **Woodcut Symbolic Folk** | Generalized tactile & craft visual direction | `0.28 / 0px / 0.14 / 0.55 / 0.10` | [styles/woodcut-symbolic-folk](styles/woodcut-symbolic-folk/index.md) | `nest` (framed field) | `rule` (carved contour); `distinct` |
| **Tactile & Craft** | **Ironic Vernacular & Everyday Ephemera** | Generalized tactile & craft visual direction | `0.34 / 2px / 0.12 / 0.48 / 0.15` | [styles/ironic-vernacular-everyday](styles/ironic-vernacular-everyday/index.md) | `ortho` | `rule` or alignment only; `shared` |
| **Atmospheric & Light** | **Glassmorphism** | Generalized atmospheric & light visual direction | `0.38 / 16px / 0.16 / 0.35 / 0.35` | [styles/glassmorphism](styles/glassmorphism/index.md) | — | — |
| **Atmospheric & Light** | **Liquid Glass Refraction** | Generalized atmospheric & light visual direction | `0.36 / 24px / 0.18 / 0.40 / 0.55` | [styles/liquid-glass-refraction](styles/liquid-glass-refraction/index.md) | — | — |
| **Atmospheric & Light** | **Aurora & Mesh Gradient** | Generalized atmospheric & light visual direction | `0.40 / 14px / 0.19 / 0.15 / 0.55` | [styles/aurora-mesh-gradient](styles/aurora-mesh-gradient/index.md) | — | — |
| **Atmospheric & Light** | **Spatial Floating Panes** | Generalized atmospheric & light visual direction | `0.42 / 20px / 0.08 / 0.40 / 0.45` | [styles/spatial-floating-panes](styles/spatial-floating-panes/index.md) | — | — |
| **Atmospheric & Light** | **Dark Luxury Obsidian** | Generalized atmospheric & light visual direction | `0.44 / 2px / 0.03 / 0.45 / 0.25` | [styles/dark-luxury-obsidian](styles/dark-luxury-obsidian/index.md) | — | — |
| **Atmospheric & Light** | **Solarpunk Biophilic Tech** | Generalized atmospheric & light visual direction | `0.40 / 16px / 0.14 / 0.40 / 0.35` | [styles/solarpunk-biophilic-tech](styles/solarpunk-biophilic-tech/index.md) | — | — |
| **Atmospheric & Light** | **Grainy Aurora Tactile** | Generalized atmospheric & light visual direction | `0.40 / 16px / 0.24 / 0.52 / 0.40` | [styles/grainy-aurora-tactile](styles/grainy-aurora-tactile/index.md) | — | — |
| **Atmospheric & Light** | **Glossy Aero Eco-Tech** | Generalized atmospheric & light visual direction | `0.38 / 20px / 0.22 / 0.58 / 0.45` | [styles/glossy-aero-eco-tech](styles/glossy-aero-eco-tech/index.md) | — | — |
| **Graphic & Print** | **Duotone Graphic** | Generalized graphic & print visual direction | `0.35 / 4px / 0.22 / 0.55 / 0.25` | [styles/duotone-graphic](styles/duotone-graphic/index.md) | — | — |
| **Graphic & Print** | **Bauhaus Primary Geometry** | Generalized graphic & print visual direction | `0.35 / 0px / 0.24 / 0.30 / 0.25` | [styles/bauhaus-primary-geometry](styles/bauhaus-primary-geometry/index.md) | — | — |
| **Graphic & Print** | **Art Deco Gilded Symmetry** | Generalized graphic & print visual direction | `0.32 / 0px / 0.12 / 0.35 / 0.20` | [styles/art-deco-gilded-symmetry](styles/art-deco-gilded-symmetry/index.md) | — | — |
| **Graphic & Print** | **Mid-Century Modern Atomic** | Generalized graphic & print visual direction | `0.38 / 12px / 0.18 / 0.35 / 0.30` | [styles/mid-century-modern-atomic](styles/mid-century-modern-atomic/index.md) | `curve` (+ `ortho`) | `gap` |
| **Graphic & Print** | **Stencil Overprint Indie Zine** | Generalized graphic & print visual direction | `0.22 / 0px / 0.25 / 0.45 / 0.20` | [styles/stencil-overprint-indie-zine](styles/stencil-overprint-indie-zine/index.md) | — | — |
| **Graphic & Print** | **Pop-Art Comic Halftone** | Generalized graphic & print visual direction | `0.22 / 0px / 0.26 / 0.60 / 0.40` | [styles/pop-art-comic-halftone](styles/pop-art-comic-halftone/index.md) | — | — |
| **Graphic & Print** | **Symbolic Painterly Poster** | Generalized graphic & print visual direction | `0.24 / 2px / 0.20 / 0.65 / 0.20` | [styles/symbolic-painterly-poster](styles/symbolic-painterly-poster/index.md) | — | — |
| **Graphic & Print** | **Surrealist Symbolic Poster** | Generalized graphic & print visual direction | `0.30 / 4px / 0.16 / 0.60 / 0.35` | [styles/surrealist-symbolic-poster](styles/surrealist-symbolic-poster/index.md) | — | — |
| **Japanese & Eastern Modern** | **Wa-Modern & Tategaki (和モダン・縦書き)** | Generalized japanese & eastern modern visual direction | `0.48 / 4px / 0.12 / 0.45 / 0.20` | [styles/wa-modern-tategaki](styles/wa-modern-tategaki/index.md) | — | — |
| **Japanese & Eastern Modern** | **Japanese Geometric Illusion** | Generalized japanese & eastern modern visual direction | `0.40 / 0px / 0.18 / 0.45 / 0.30` | [styles/japanese-geometric-illusion](styles/japanese-geometric-illusion/index.md) | `tess` | `step` (tone by cell orientation) |
| **Japanese & Eastern Modern** | **Mandala Cosmic Editorial** | Generalized japanese & eastern modern visual direction | `0.24 / 9999px / 0.16 / 0.50 / 0.25` | [styles/mandala-cosmic-editorial](styles/mandala-cosmic-editorial/index.md) | `polar` | `rule` (ring bands); `distinct` by direction colour |
| **Japanese & Eastern Modern** | **Hyper-Editorial Annotated Grid** | Generalized japanese & eastern modern visual direction | `0.24 / 0px / 0.08 / 0.30 / 0.15` | [styles/hyper-editorial-annotated-grid](styles/hyper-editorial-annotated-grid/index.md) | — | — |
| **Japanese & Eastern Modern** | **Vernacular Psyche Collage** | Generalized japanese & eastern modern visual direction | `0.14 / 0px / 0.30 / 0.65 / 0.35` | [styles/vernacular-psyche-collage](styles/vernacular-psyche-collage/index.md) | — | — |
| **Japanese & Eastern Modern** | **Underground Theatrical Woodblock** | Generalized japanese & eastern modern visual direction | `0.10 / 0px / 0.24 / 0.60 / 0.25` | [styles/underground-theatrical-woodblock](styles/underground-theatrical-woodblock/index.md) | — | — |
| **Japanese & Eastern Modern** | **Theatrical High-Contrast Editorial** | Generalized japanese & eastern modern visual direction | `0.42 / 0px / 0.26 / 0.65 / 0.22` | [styles/theatrical-high-contrast-editorial](styles/theatrical-high-contrast-editorial/index.md) | — | — |
| **Japanese & Eastern Modern** | **Retro Pop Curated Collage** | Generalized japanese & eastern modern visual direction | `0.26 / 6px / 0.28 / 0.62 / 0.32` | [styles/retro-pop-curated-collage](styles/retro-pop-curated-collage/index.md) | — | — |
| **Postmodern & New Wave** | **Postmodern Geometric Pattern** | Generalized postmodern & new wave visual direction | `0.24 / 12px mixed / 0.30 / 0.40 / 0.50` | [styles/postmodern-geometric-pattern](styles/postmodern-geometric-pattern/index.md) | — | — |
| **Postmodern & New Wave** | **Stepped New Wave Typography** | Generalized postmodern & new wave visual direction | `0.32 / 0px / 0.18 / 0.25 / 0.40` | [styles/stepped-new-wave-type](styles/stepped-new-wave-type/index.md) | — | — |
| **Postmodern & New Wave** | **Layered Digital New Wave** | Generalized postmodern & new wave visual direction | `0.18 / 0px / 0.26 / 0.55 / 0.55` | [styles/layered-digital-new-wave](styles/layered-digital-new-wave/index.md) | `nest` + `diag` | `overlap`; `distinct` by texture |
| **Postmodern & New Wave** | **Layered Discourse Typography** | Generalized postmodern & new wave visual direction | `0.22 / 0px / 0.16 / 0.35 / 0.30` | [styles/layered-discourse-typography](styles/layered-discourse-typography/index.md) | — | — |
| **Postmodern & New Wave** | **Modular Bitmap Editorial** | Generalized postmodern & new wave visual direction | `0.28 / 0px / 0.14 / 0.30 / 0.35` | [styles/modular-bitmap-editorial](styles/modular-bitmap-editorial/index.md) | — | — |
| **Postmodern & New Wave** | **Neo-Constructivist Magazine** | Generalized postmodern & new wave visual direction | `0.26 / 0px / 0.24 / 0.45 / 0.40` | [styles/neo-constructivist-magazine](styles/neo-constructivist-magazine/index.md) | — | — |
| **Postmodern & New Wave** | **Dutch Systematic Play** | Generalized postmodern & new wave visual direction | `0.30 / 2px / 0.28 / 0.42 / 0.38` | [styles/dutch-systematic-play](styles/dutch-systematic-play/index.md) | — | — |
| **Postmodern & New Wave** | **New Wave Eclectic Sleeve** | Generalized postmodern & new wave visual direction | `0.28 / 0px / 0.30 / 0.55 / 0.28` | [styles/new-wave-eclectic-sleeve](styles/new-wave-eclectic-sleeve/index.md) | — | — |
| **Punk, Collage & Grunge** | **Dada Anti-Order Collage** | Generalized punk, collage & grunge visual direction | `0.15 / 0px / 0.18 / 0.55 / 0.65` | [styles/dada-anti-order-collage](styles/dada-anti-order-collage/index.md) | — | — |
| **Punk, Collage & Grunge** | **Détournement Collage Zine** | Generalized punk, collage & grunge visual direction | `0.20 / 0px / 0.22 / 0.55 / 0.25` | [styles/detournement-collage-zine](styles/detournement-collage-zine/index.md) | — | — |
| **Punk, Collage & Grunge** | **Event-Score Broadsheet** | Generalized punk, collage & grunge visual direction | `0.34 / 0px / 0.04 / 0.20 / 0.15` | [styles/fluxus-score-broadsheet](styles/fluxus-score-broadsheet/index.md) | — | — |
| **Punk, Collage & Grunge** | **Punk Ransom Collage** | Generalized punk, collage & grunge visual direction | `0.14 / 0px / 0.28 / 0.50 / 0.35` | [styles/punk-ransom-collage](styles/punk-ransom-collage/index.md) | — | — |
| **Punk, Collage & Grunge** | **Grunge Deconstructed Editorial** | Generalized punk, collage & grunge visual direction | `0.16 / 0px / 0.12 / 0.50 / 0.30` | [styles/grunge-deconstructed-editorial](styles/grunge-deconstructed-editorial/index.md) | — | — |
| **Punk, Collage & Grunge** | **Polemic Banner Photomontage** | Generalized punk, collage & grunge visual direction | `0.18 / 0px / 0.22 / 0.55 / 0.20` | [styles/polemic-banner-photomontage](styles/polemic-banner-photomontage/index.md) | — | — |
| **Punk, Collage & Grunge** | **New Rave Stencil Collage** | Generalized punk, collage & grunge visual direction | `0.16 / 0px / 0.36 / 0.60 / 0.68` | [styles/new-rave-stencil-collage](styles/new-rave-stencil-collage/index.md) | — | — |
| **Punk, Collage & Grunge** | **Rave Flyer High-Density** | Generalized punk, collage & grunge visual direction | `0.08 / 4px / 0.35 / 0.60 / 0.75` | [styles/rave-flyer-high-density](styles/rave-flyer-high-density/index.md) | — | — |
| **Technical & Data** | **Cyberpunk & Terminal Dark-Tech** | Generalized technical & data visual direction | `0.30 / 2-6px / 0.24 / 0.30 / 0.55` | [styles/cyberpunk-terminal](styles/cyberpunk-terminal/index.md) | — | — |
| **Technical & Data** | **Blueprint & CAD Schematic** | Generalized technical & data visual direction | `0.32 / 0px / 0.14 / 0.30 / 0.10` | [styles/blueprint-cad-schematic](styles/blueprint-cad-schematic/index.md) | — | — |
| **Technical & Data** | **Developer CLI & Docs Minimal** | Generalized technical & data visual direction | `0.45 / 6px / 0.06 / 0.15 / 0.10` | [styles/developer-cli-docs-minimal](styles/developer-cli-docs-minimal/index.md) | — | — |
| **Technical & Data** | **Futuristic HUD & Telemetry** | Generalized technical & data visual direction | `0.25 / 0px / 0.16 / 0.35 / 0.55` | [styles/futuristic-hud-telemetry](styles/futuristic-hud-telemetry/index.md) | — | — |
| **Technical & Data** | **Retro, Y2K & Pixel Revival** | Generalized technical & data visual direction | `0.25 / 0-4px / 0.20 / 0.45 / 0.40` | [styles/retro-y2k-pixel](styles/retro-y2k-pixel/index.md) | — | — |
| **Technical & Data** | **Vaporwave Synth Horizon** | Generalized technical & data visual direction | `0.28 / 4px / 0.28 / 0.50 / 0.55` | [styles/vaporwave-synth-horizon](styles/vaporwave-synth-horizon/index.md) | — | — |
| **Technical & Data** | **Hyper-Technical Data Graphic** | Generalized technical & data visual direction | `0.18 / 0px / 0.18 / 0.30 / 0.35` | [styles/hyper-technical-data-graphic](styles/hyper-technical-data-graphic/index.md) | — | — |
| **Technical & Data** | **Generative Glitch Data** | Generalized technical & data visual direction | `0.20 / 0px / 0.26 / 0.40 / 0.70` | [styles/generative-glitch-data](styles/generative-glitch-data/index.md) | — | — |
| **Expressive & Culture** | **Neo-Brutalism** | Generalized expressive & culture visual direction | `0.28 / 0-4px / 0.25 / 0.30 / 0.40` | [styles/neo-brutalism](styles/neo-brutalism/index.md) | — | — |
| **Expressive & Culture** | **Maximalism (Mixed Media)** | Generalized expressive & culture visual direction | `0.15 / 8px / 0.24 / 0.70 / 0.60` | [styles/maximalism-mixed-media](styles/maximalism-mixed-media/index.md) | — | — |
| **Expressive & Culture** | **Anti-Design & Radical Experimental** | Generalized expressive & culture visual direction | `0.22 / 0px / 0.26 / 0.40 / 0.70` | [styles/anti-design-experimental](styles/anti-design-experimental/index.md) | — | — |
| **Expressive & Culture** | **Playful Gamified Pop** | Generalized expressive & culture visual direction | `0.30 / 20px / 0.22 / 0.55 / 0.65` | [styles/playful-gamified-pop](styles/playful-gamified-pop/index.md) | — | — |
| **Expressive & Culture** | **Illustration-Led** | Generalized expressive & culture visual direction | `0.40 / 12px / 0.16 / 0.55 / 0.40` | [styles/illustration-led](styles/illustration-led/index.md) | — | — |
| **Expressive & Culture** | **Psychedelic Vibrating Poster** | Generalized expressive & culture visual direction | `0.08 / 24px organic / 0.34 / 0.65 / 0.45` | [styles/psychedelic-vibrating-poster](styles/psychedelic-vibrating-poster/index.md) | — | — |
| **Expressive & Culture** | **Acid Distorted Typography** | Generalized expressive & culture visual direction | `0.16 / 0px / 0.34 / 0.45 / 0.60` | [styles/acid-distorted-typography](styles/acid-distorted-typography/index.md) | — | — |
| **Expressive & Culture** | **Chrome Blob 3D Typography** | Generalized expressive & culture visual direction | `0.34 / 24px / 0.26 / 0.64 / 0.50` | [styles/chrome-blob-3d-typography](styles/chrome-blob-3d-typography/index.md) | — | — |
| **Motion, Media & Spatial** | **Kinetic Typography & Motion-Led** | Generalized motion, media & spatial visual direction | `0.35 / 8px / 0.18 / 0.25 / 0.90` | [styles/kinetic-motion](styles/kinetic-motion/index.md) | — | — |
| **Motion, Media & Spatial** | **Kinetic Poster Typography** | Generalized motion, media & spatial visual direction | `0.25 / 0px / 0.22 / 0.20 / 0.75` | [styles/kinetic-poster-typography](styles/kinetic-poster-typography/index.md) | — | — |
| **Motion, Media & Spatial** | **Scrollytelling Cinematic** | Generalized motion, media & spatial visual direction | `0.35 / 12px / 0.16 / 0.65 / 0.90` | [styles/scrollytelling-cinematic](styles/scrollytelling-cinematic/index.md) | — | — |
| **Motion, Media & Spatial** | **3D & WebGL Spatial** | Generalized motion, media & spatial visual direction | `0.35 / 12px / 0.16 / 0.65 / 0.75` | [styles/3d-webgl-spatial](styles/3d-webgl-spatial/index.md) | — | — |
| **Motion, Media & Spatial** | **Interactive Canvas & Generative** | Generalized motion, media & spatial visual direction | `0.35 / 10px / 0.18 / 0.75 / 0.85` | [styles/interactive-canvas-generative](styles/interactive-canvas-generative/index.md) | — | — |
| **Motion, Media & Spatial** | **Photography-Led (Cinematic / Editorial)** | Generalized motion, media & spatial visual direction | `0.35 / 2px / 0.10 / 0.75 / 0.25` | [styles/photography-led](styles/photography-led/index.md) | — | — |
| **Motion, Media & Spatial** | **Jitter Cinematic Title Motion** | Generalized motion, media & spatial visual direction | `0.44 / 0px / 0.14 / 0.45 / 0.85` | [styles/jitter-cinematic-title-motion](styles/jitter-cinematic-title-motion/index.md) | — | — |
| **Motion, Media & Spatial** | **Neon Layered Cyber-Editorial** | Generalized motion, media & spatial visual direction | `0.20 / 2px / 0.34 / 0.50 / 0.52` | [styles/neon-layered-cyber-editorial](styles/neon-layered-cyber-editorial/index.md) | — | — |

---

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
- **Samantha Warren (2012)**, *Style Tiles* (divergent visual direction alignment).
- **Björn Ottosson (2020)**, *Oklab / OKLCH* & **Andrew Somers / Myndex**, *APCA* ($L^c$).
