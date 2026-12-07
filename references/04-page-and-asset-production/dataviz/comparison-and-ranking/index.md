# DataViz Deep-Dive: Comparison & Ranking

`@references/04-page-and-asset-production/dataviz/comparison-and-ranking(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function render_bullet_graph(x, y, w, h, val, target, bands):
  for band in bands: draw_rect(x, y, w * band.ratio, h, fill = band.neutral_tint)
  draw_rect(x, y + 0.25 * h, w * val, 0.5 * h, fill = primary_ink)
  draw_line(x + w * target, y + 0.1 * h, x + w * target, y + 0.9 * h, width = 2)
```

## Grounded References & Standards
- **Stephen Few (2005)**, *Bullet Graph Design Specification* (Perceptual Edge).
- **William S. Cleveland & Robert McGill (1984)**, *Graphical Perception*.
- **Edward R. Tufte (1983)**, *Small Multiples & Slopegraphs*.
