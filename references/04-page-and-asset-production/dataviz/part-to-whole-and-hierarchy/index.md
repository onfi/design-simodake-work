# DataViz Deep-Dive: Part-to-Whole & Hierarchy

`@references/04-page-and-asset-production/dataviz/part-to-whole-and-hierarchy(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function squarify_treemap(values, rect):
  total = sum(values)
  for v in sort_desc(values):
    area = (v / total) * (rect.w * rect.h)
    sub_rect = split_along_shorter_edge(rect, area)
    draw_rect(sub_rect)
```

## Grounded References & Standards
- **Ben Shneiderman (1992)**, *Tree visualization with tree-maps: 2-d space-filling approach*, ACM TOG.
- **Financial Times**, *Visual Vocabulary* (Part-to-Whole).
