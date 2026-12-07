# DataViz: Calendar and Matrix Heatmap

`@references/04-page-and-asset-production/dataviz/calendar-and-matrix-heatmap(cell_gap_px=2, palette_type=sequential_cvd, show_values=false)`

## Intent & Definition
Encodes two-dimensional tabular or temporal-calendar data using color saturation/luminance within a uniform grid of cells. Reveals periodicity, clusters, and anomalies across dense matrices (e.g., day-of-week $\times$ week-of-year or feature $\times$ cohort) using perceptually uniform, color-vision-deficiency-safe (CVD-safe) sequential or diverging ramps.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cell_gap_px` | px | $1\text{–}4$ | `2` | Uniform gutter between adjacent matrix cells |
| `palette_type` | enum | `sequential_cvd \| diverging_cvd` | `sequential_cvd` | Perceptually uniform color ramp |
| `show_values` | boolean | `true \| false` | `false` | Overlay numeric values inside cells |
| `cell_radius_px` | px | $0\text{–}4$ | `2` | Corner rounding for matrix cells |

## Formula & Procedural Algorithm
Normalized intensity $u_{r,c} \in [0, 1]$ for cell $(r, c)$ with value $v_{r,c}$:

$$u_{r,c} = \text{clamp}\left(\frac{v_{r,c} - v_{\min}}{v_{\max} - v_{\min}}, 0, 1\right), \quad \text{color}_{r,c} = \text{interpolate\_oklch}(\text{ramp}, u_{r,c})$$

```text
function render_matrix_heatmap(grid, rows, cols, cell_size, gap):
  v_min = min(grid); v_max = max(grid)
  for r in 0 .. rows - 1:
    for c in 0 .. cols - 1:
      u = (grid[r][c] - v_min) / max(1e-9, v_max - v_min)
      x = c * (cell_size + gap)
      y = r * (cell_size + gap)
      draw_rect(x, y, cell_size, cell_size, fill = sample_cvd_ramp(u), radius = cell_radius_px)
```

## Grounded References & Standards
- **Mark A. Harrower & Cynthia A. Brewer (2003)**, *ColorBrewer.org* (Sequential & Diverging CVD-safe ramps).
- **Leland Wilkinson (2005)**, *The Grammar of Graphics* (Tile/Rect geometry on categorical/temporal grids).
