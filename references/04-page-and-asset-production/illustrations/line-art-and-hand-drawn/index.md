# Illustration Deep-Dive: Editorial Line Art & Hand-Drawn Ink

`@references/04-page-and-asset-production/illustrations/line-art-and-hand-drawn(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function render_editorial_line_art(contours, spot_shapes, ink, accent):
  for s in spot_shapes: draw_path(s, fill = accent, opacity = 0.25, offset = (4, 4))
  for c in contours:    draw_path(c, stroke = ink, width = 1.75, cap = "round")
```

## Grounded References & Standards
- **W3C**, *SVG 2* (`stroke-linecap`, `currentColor`) & *Filter Effects* (`feDisplacementMap`).
- **Paul Rand (1993)**, *Design, Form, and Chaos* (expressive economy of line).
