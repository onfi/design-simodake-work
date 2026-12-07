# Style Deep-Dive: Academic & Scientific Monograph

`@references/02-rough-visual-competition/styles/academic-scientific-monograph(contrast_floor=88, radius_scale=0.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.48, Radius: 0px, Border: 1px, Shadow: 0, Chroma: 0.03, TypeRatio: 1.200, Media: 0.25, Motion: 0.05)`
- **Color & Polarity**: High-clarity archival white (`oklch(0.99 0.003 90)`) with deep academic ink (`oklch(0.14 0.005 260)`) and a single muted cobalt or burgundy citation accent. Body APCA $|L^c| \ge 88$.
- **Typography**: Classical *Transitional Serif* for long-form prose ($60\text{–}68\text{ ch}$ measure), *Monospace* for equations/data, and *Small Caps* for section/theorem headers.
- **Spatial Rhythm**: Wide outer margin column (`25%–30%` width) reserved for sidenotes, figure captions, and citation anchors aligned to baseline.
- **Companion Techniques**: `@references/03-detailed-style-definition/spacing-and-grid-systems/editorial-multi-column-flow`, `@references/03-detailed-style-definition/spacing-and-grid-systems/vertical-baseline-rhythm`, `@references/03-detailed-style-definition/typography/dense-tabular-numeric-ui`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | `75–105` | `88` | Minimum prose and equation luminance contrast floor |
| `radius_scale` | multiplier | `0.0–0.5` | `0.0` | Multiplier applied to figure/table frame corners |

## Formula & Procedural Algorithm
- **Sidenote & Prose Split**: Main prose column $W_{\text{prose}} \le 66\text{ ch}$; margin sidenote column $W_{\text{margin}} = 0.35 \cdot W_{\text{prose}}$ with baseline-aligned vertical anchors.
```text
function render_monograph_page(prose_blocks, sidenotes, baseline_px = 24):
  W_prose = min(66 * ch_width, 640)
  W_margin = W_prose * 0.35
  for block in prose_blocks:
    snap_to_baseline(block, step = baseline_px)
    if block.has_sidenote:
      place_margin_note(block.sidenote, x = W_prose + 32, y = block.y, width = W_margin)
```

## Grounded References & Standards
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (page proportion, measure, and marginalia).
- **Edward Tufte (1997)**, *Visual Explanations* (sidenote integration of text, data, and figures).
