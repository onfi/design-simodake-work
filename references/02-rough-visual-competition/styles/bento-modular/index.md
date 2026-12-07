# Style Deep-Dive: Bento Modular

`@references/02-rough-visual-competition/styles/bento-modular(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.25, Radius: 20px, Border: 1px, Shadow: 10px, Chroma: 0.12, TypeRatio: 1.200, Media: 0.45, Motion: 0.35)`
- **Geometry**: $C = 4\text{ or }6$ columns, uniform gutter $g \in [16, 24]\text{ px}$; cells span $(w_i \times h_i) \in \{1\times1, 2\times1, 1\times2, 2\times2\}$. Concentric inner radius $r_{\text{in}} = \max(0, r_{\text{out}} - p)$.
- **Surface**: Elevated `surface-container` cards (`1px` subtle border) alternating high-density UI/metric tiles with sparse typographic statements.

- Anchor the grid with 1–2 `2x2` hero cells; keep `1x1` cells $\le 3$ data points each to prevent uniform visual noise.
- Collapse multi-span cells cleanly to $1$-column stack on mobile ($W < 640\text{ px}$).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Formula & Procedural Algorithm
```text
function render_bento_grid(container_W, cols = 4, gutter = 20, cells, r_out = 20, p = 24):
  unit = (container_W - gutter * (cols - 1)) / cols
  r_in = max(0, r_out - p)
  for c in cells:
    w = c.col_span * unit + (c.col_span - 1) * gutter
    h = c.row_span * unit + (c.row_span - 1) * gutter
    draw_rect(c.col * (unit + gutter), c.row * (unit + gutter), w, h, radius = r_out, border = 1)
```
- **Density Guard**: Cap `1x1` cells at $\le 3$ data points; anchor with 1–2 `2x2` hero cells.

## Grounded References & Standards
- **Tonal Elevation Systems** tonal surface-container hierarchy.
- **Dual-Tier Enterprise Spacing Systems**, dual-tier component vs. layout spacing.
