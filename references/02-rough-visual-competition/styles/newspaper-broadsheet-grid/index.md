# Style Deep-Dive: Newspaper Broadsheet Grid

`@references/02-rough-visual-competition/styles/newspaper-broadsheet-grid(contrast_floor=90, radius_scale=0.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.24, Radius: 0px, Border: 1px, Shadow: 0, Chroma: 0.02, TypeRatio: 1.414, Media: 0.35, Motion: 0.05)`
- **Color & Polarity**: Newsprint off-white (`oklch(0.95 0.012 85)`) with dense carbon-black ink (`oklch(0.15 0.005 85)`) and optional single editorial crimson rule. Body APCA $|L^c| \ge 90$.
- **Typography**: High-contrast *Modern Serif* display masthead ($r = 1.414$), *Transitional Serif* justified body columns, and condensed sans-serif datelines/kickers.
- **Spatial Rhythm**: Multi-column broadsheet (`4–6` columns on desktop) separated by `1px` vertical column rules and `2px–4px` horizontal section bars.
- **Companion Techniques**: `@references/03-detailed-style-definition/spacing-and-grid-systems/editorial-multi-column-flow`, `@references/03-detailed-style-definition/surfaces-and-elevation/flat-hairline-border-system`, `@references/03-detailed-style-definition/spacing-and-grid-systems/vertical-baseline-rhythm`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | `80–105` | `90` | Minimum newsprint ink-on-paper luminance contrast floor |
| `radius_scale` | multiplier | `0.0–0.2` | `0.0` | Multiplier applied to frame corners (sharp broadsheet edges) |

## Formula & Procedural Algorithm
- **Column & Rule Geometry**: $N_{\text{cols}} = \max(1, \lfloor W_{\text{canvas}} / 220 \rfloor)$; vertical `1px` rule placed at midpoint $x_i + W_{\text{col}} + \frac{g}{2}$ of each gutter $g = 24\text{ px}$.
```text
function render_broadsheet(canvas_W, articles, gutter = 24):
  N_cols = clamp(floor(canvas_W / 220), 1, 6)
  col_W = (canvas_W - (N_cols - 1) * gutter) / N_cols
  for i in range(1, N_cols):
    x_rule = i * col_W + (i - 0.5) * gutter
    draw_vertical_rule(x_rule, stroke_px = 1, alpha = 0.25)
  flow_articles_into_columns(articles, col_W, dropcap_lines = 3)
```

## Grounded References & Standards
- **Allen Hurlburt (1977)**, *Layout: The Design of the Printed Page* (modular broadsheet grids and column rules).
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design* (multi-column editorial hierarchy).
