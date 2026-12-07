# DataViz Deep-Dive: Flows, Heatmaps & Cohort Retention Matrices

`@references/04-page-and-asset-production/dataviz/flows-and-matrices(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function render_cohort_matrix(cohorts, cell_w = 48, cell_h = 32):
  for i, row in enumerate(cohorts):
    for k in range(len(row.periods)):
      R = row.active[k] / row.size_n0
      draw_cell(x = k * cell_w, y = i * cell_h, fill = colorbrewer_seq(R), label = f"{round(R*100)}%")
```

## Grounded References & Standards
- **Mark A. Harrower & Cynthia A. Brewer (2003)**, *ColorBrewer.org* (Sequential & Diverging CVD-safe palettes).
- **Financial Times**, *Visual Vocabulary* (Flow & Spatial).
