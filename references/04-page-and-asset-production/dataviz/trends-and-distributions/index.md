# DataViz Deep-Dive: Trends & Distributions

`@references/04-page-and-asset-production/dataviz/trends-and-distributions(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function render_sparkline(values, w = 80, h = 20):
  pts = [(i * w / (len(values) - 1), h - norm(v, values) * h) for i, v in enumerate(values)]
  draw_polyline(pts, stroke = 1.5, axes = false, legend = false)
  draw_dot(pts[-1], r = 2.5, fill = accent)
```

## Grounded References & Standards
- **Edward R. Tufte (2006)**, *Beautiful Evidence* (Sparklines).
- **William S. Cleveland & Robert McGill (1984)**, *Banking to $45^\circ$*.
