# Style Deep-Dive: Academic & Scientific Monograph

`@references/02-rough-visual-competition/styles/academic-scientific-monograph(contrast_floor=88, radius_scale=0.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.48, Radius: 0px, Border: 0px (1px rules inside tables only), Shadow: 0, Chroma: 0.03, TypeRatio: 1.200, Media: 0.25, Motion: 0.05)`
- **Color & Polarity**: High-clarity archival white (`oklch(0.99 0.003 90)`) with deep academic ink (`oklch(0.14 0.005 260)`) and a single muted cobalt or burgundy citation accent. Body APCA $|L^c| \ge 88$.
- **Typography**: Classical *Transitional Serif* for long-form prose ($60\text{–}68\text{ ch}$ measure), *Monospace* for equations/data, and *Small Caps* for section/theorem headers.
- **Spatial Rhythm**: One prose column per page. When sidenotes or figures accompany the text, a wide outer margin column (`25%–30%` width) holds them level with the passage they belong to; otherwise figures sit inside the column at full column width or alone on a plate page with the caption beneath. Text, margin, and figures are separated by white space, not by rules or frames.
- **Companion Techniques**: `@references/03-detailed-style-definition/spacing-and-grid-systems/editorial-multi-column-flow`, `@references/03-detailed-style-definition/typography/dense-tabular-numeric-ui`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#215caf`, `sub=#007894`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | `75–105` | `88` | Minimum prose and equation luminance contrast floor |
| `radius_scale` | multiplier | `0.0–0.5` | `0.0` | Multiplier applied to figure/table frame corners |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=undivided)`. In six measured pages, all four text pages hold one justified column and none holds two; two of six add a wide outer margin carrying figures level with their passage, one sets the figure inside the column at full column width, and one is a plate page with a single centred figure. All six carry a running head line. Visibility is `invisible`: five of six have no drawn rule or frame and divide the page by white space alone; `visible rule` occurs only inside a table (one of six). Column and margin proportions via `@references/04-page-and-asset-production/layouts/editorial-longform-article-rail` and `@references/03-detailed-style-definition/spacing-and-grid-systems/vertical-baseline-rhythm`. |
| **Fill** | `type only` and `void` on one paper ground: the paper covers $0.75\text{–}0.90$ of the area in five of six and the ink is line-like throughout. Figures are unframed line drawings in all four works that have them. No tinted panel, solid area, reversed block, `photo` or `gradient` occurs, and no second ink colour appears in any of the six. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=none)`, `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`. |
| **Face Relations** | *Adjacent*: Boundary = white space only (five of six); `rule` inside a table (one of six); `overlap` never occurs. Difference = `shared` (six of six): text, margin, and figures keep the same ground. Junction = `T-stop` inside the table (one of one). Alternation: none observed. *Non-adjacent*: Dominance = the prose column by area (four of six), otherwise the single figure or table of the page. Echo = a repeated heading or numbered-equation pattern down the column (three of six). Balance = `asymmetric counterweight` when a figure margin is present (two of six, mass shifted toward the column); `symmetric` on the plate page; otherwise a centred column. Depth order: Not specified (no overlap). |

## Formula & Procedural Algorithm
- **Sidenote & Prose Split**: Main prose column $W_{\text{prose}} \le 66\text{ ch}$; margin sidenote column $W_{\text{margin}} = 0.35 \cdot W_{\text{prose}}$ with baseline-aligned vertical anchors.
```text
function render_monograph_page(prose_blocks, sidenotes, baseline_px = 24):
  W_prose = min(66 * ch_width, 640)
  W_margin = W_prose * 0.35
  for block in prose_blocks:
    snap_to_baseline(block, step = baseline_px)
    if block.has_sidenote:
      place_margin_note(block.sidenote, x = W_prose + 32, y = block.y, width = W_margin)   // no rule between prose and margin
    if block.is_figure and not block.has_sidenote:
      place_unframed_figure(block, width = W_prose, caption = "below")
```

## Grounded References & Standards
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (page proportion, measure, and marginalia).
- **Edward Tufte (1997)**, *Visual Explanations* (sidenote integration of text, data, and figures).
- **Measured sample of six pages from printed scientific books (1482–1873) from an open image repository**, *paper and ink fields by area, line-like share of ink, edge-direction spectrum, lightness difference across field boundaries, mass centroid*.
