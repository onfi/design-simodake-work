# Illustration: Monoline Technical Spot Icons

`@references/04-page-and-asset-production/illustrations/monoline-technical-spot-icons(scale_factor=1.0, contrast_floor=75, stroke_weight=1.5)`

## Intent & Definition
Precision-grid spot illustrations and technical iconography constructed from uniform-weight strokes, consistent corner radii, and open or closed geometric primitives. Ideal for developer documentation, feature grids, and system architecture callouts.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5\text{–}2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45\text{–}105$ | `75` | Minimum luminance contrast floor |
| `stroke_weight` | px | $1.0\text{–}2.5$ | `1.5` | Uniform stroke thickness on a 24px or 48px base grid |

## Formula & Procedural Algorithm
All vertices snap to an integer or half-pixel grid $G = \{ (x, y) \mid 2x, 2y \in \mathbb{Z} \}$ with uniform stroke width $w_s$ and optical corner radius $R_c = 2 w_s$.

```text
function render_monoline_spot(primitives, grid_size, stroke_weight, ink):
  for p in primitives:
    snapped = snap_to_grid(p.points, step = 0.5)
    draw_path(snapped, stroke = ink, width = stroke_weight, cap = "round", join = "round", fill = "none")
```

## Grounded References & Standards
- **W3C**, *SVG 2* (`vector-effect="non-scaling-stroke"`, `stroke-linejoin="round"`).
- **ISO 7000**, *Graphical symbols for use on equipment* (optical grid alignment and stroke uniformity).
