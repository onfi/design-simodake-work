# Vector Deep-Dive: Geometric Grids, Truchet, Voronoi & Diagrams

`@references/04-page-and-asset-production/vectors/geometric-grids-and-tessellations(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function render_truchet_grid(cols, rows, cell_s):
  for r in range(rows):
    for c in range(cols):
      rot_deg = random_choice([0, 90, 180, 270])
      draw_quarter_arc_tile(x = c * cell_s, y = r * cell_s, s = cell_s, rotate = rot_deg)
```

## Grounded References & Standards
- **Sébastien Truchet (1704)** / **Cyril Stanley Smith (1987)**, *Truchet tilings*.
- **W3C**, *SVG 2* (`<pattern>`, `<use>`, `<defs>`).
