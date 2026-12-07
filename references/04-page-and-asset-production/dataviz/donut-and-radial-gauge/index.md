# DataViz: Donut and Radial Gauge

`@references/04-page-and-asset-production/dataviz/donut-and-radial-gauge(inner_radius_ratio=0.65, start_angle_deg=-90, max_slices=5)`

## Intent & Definition
Encodes part-to-whole proportions (Donut) or single-metric progress toward a target (Radial Gauge) using arc length and angle. The hollow center provides space for a primary KPI summary. Limited to $\le 5$ slices in Donut mode to preserve angular discriminability.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `inner_radius_ratio` | ratio | $0.50\text{–}0.80$ | `0.65` | Ratio of inner cutout radius to outer radius |
| `start_angle_deg` | degrees | $-180\text{–}180$ | `-90` | Starting angle ($-90^\circ$ = 12 o'clock) |
| `max_slices` | integer | $2\text{–}6$ | `5` | Maximum segments before grouping into "Other" |
| `pad_angle_deg` | degrees | $0.0\text{–}3.0$ | `1.5` | Angular gap between adjacent segments |

## Formula & Procedural Algorithm
For segment $i$ with value $v_i \ge 0$ and total $T = \sum v_i$, angular sweep $\Delta\theta_i$:

$$\Delta\theta_i = \frac{v_i}{T} \cdot 2\pi, \quad \theta_{i+1} = \theta_i + \Delta\theta_i$$

```text
function render_donut(values, cx, cy, r_outer, r_inner, start_rad):
  total = sum(values)
  theta = start_rad
  for i, v in enumerate(values):
    sweep = (v / total) * 2 * PI
    draw_arc_annulus(cx, cy, r_inner, r_outer, theta, theta + sweep - pad_rad, fill = palette[i])
    theta += sweep
  draw_centered_kpi(cx, cy, total)
```

## Grounded References & Standards
- **William S. Cleveland & Robert McGill (1984)**, *Graphical Perception* (Angle/arc length ranked below position/length).
- **Financial Times**, *Visual Vocabulary* (Part-to-Whole guidelines & slice-count limits).
