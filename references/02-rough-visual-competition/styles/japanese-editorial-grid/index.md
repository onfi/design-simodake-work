# Style Deep-Dive: Japanese Editorial Grid

`@references/02-rough-visual-competition/styles/japanese-editorial-grid(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.48, Radius: 0px, Border: 1px hairline, Shadow: 0px, Chroma: 0.04, TypeRatio: 1.414, Media: 0.35, Motion: 0.15)`
- Asymmetric modular grids inspired by modern Japanese print editorial design, combining vertical writing-mode accents (`vertical-rl`), generous negative space (*ma*), crisp hairline rules, and disciplined typographic hierarchy.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`, `@references/03-detailed-style-definition/typography/japanese-vertical-tategaki`, `@references/03-detailed-style-definition/surfaces-and-elevation/flat-hairline-border-system`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`, `@references/04-page-and-asset-production/motion-and-interaction/clip-path-mask-reveal`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#7f0019`, `sub=#516fb9`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum body and caption luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (editorial grids favor `0px`) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho` with `nest`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho)`; in seven measured pages, all seven are ordered by horizontal and vertical directions only, and five first cut the page into horizontal tiers (a heading row, then one or two tiers below). Four of seven enclose a block in a closed ruled frame (`cut_family=nest`), so visibility is `visible rule` for frames and `color-field edge` or `gap` around pictures; a free-standing vertical rule beside a side rail appears in none of the seven. Running text is vertical and read right to left in six of seven, with horizontal lines kept for heading rows, titles in panels and captions: `@references/00-layout-primitives/tategaki-vertical-flow`. Tiers and modules via `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`. |
| **Fill** | Dominant face = `type only` on paper in four of seven (paper share $0.71\text{–}0.83$) or `photo` in three of seven. Supporting faces = small `photo` or drawing set into open paper, and `solid field` panels or bars carrying reversed type (two of seven). Ink is one colour on paper in six of seven; one work prints in a single red ink with a second colour in its heading panels. Open paper beyond line spacing is clear in two of seven; the other type pages are densely set inside their frames. Palette via `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=hairline, adjacency_mode=shared_unified)` for framed text faces and `(fill_mode=photo_clip, edge_mode=none, adjacency_mode=strict_distinct)` for pictures. |
| **Face Relations** | *Adjacent*: Boundary = `rule` as a closed frame (four of seven); `field edge` where photograph, text block and panel meet (one); `gap` between or around pictures (two); `overlap` only as caption bars over picture edges (one). Difference = `shared` for faces on the paper ground, `distinct` between picture and paper (boundary-weighted mean $\Delta L \approx 0.15\text{–}0.45$). Junction = `T-stop` (two works; not observable in the others). Alternation: Not specified. *Non-adjacent*: Dominance = the block title in the largest type stands at the right of its block, where reading starts (four of seven). Balance = `asymmetric counterweight` in five of seven, `symmetric` in two (a mirrored double page and a cover). Echo = small boxed labels or reversed caption bars repeated down the page (two of seven). Depth order: Not specified. |

## Formula & Procedural Algorithm
Asymmetric column-to-margin ratio with *ma* negative space allocation $S_{\text{ma}}$ and vertical rail width $W_{\text{vert}}$:
$$W_{\text{content}} = W_{\text{page}} \cdot (1 - S_{\text{ma}}) - W_{\text{vert}}, \quad r_{\text{corner}} = 0\text{ px}$$

```text
function layout_japanese_editorial(page_w, s_ma = 0.48, w_vert = 48):
  margin_outer = page_w * (s_ma * 0.5)
  w_content = page_w - (2 * margin_outer) - w_vert
  place_vertical_rail(x = margin_outer, w = w_vert, writing_mode = "vertical-rl")
  place_hairline_frame(x = margin_outer + w_vert + 16, w = w_content + 32)   // closed ruled frame around the block; no lone vertical rule beside the rail
  place_main_grid(x = margin_outer + w_vert + 32, w = w_content, cols = 6, gap = 24)
```

## Grounded References & Standards
- **W3C CSS Writing Modes Level 3**, *Vertical Text Layout & Orthogonal Flows*.
- **Ikko Tanaka & Kenya Hara**, *Ma (Negative Space) & Asymmetric Editorial Composition Principles*.
- **Measured sample of seven magazine and journal pages (four contents pages, two pictorial pages, one cover, 1923–1944) from an open image repository**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid*.
