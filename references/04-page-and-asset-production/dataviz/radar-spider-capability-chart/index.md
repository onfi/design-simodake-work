# DataViz: Radar / Spider Capability Chart

`@references/04-page-and-asset-production/dataviz/radar-spider-capability-chart(axis_count_min=4, axis_count_max=8, fill_opacity=0.22)`

## Intent & Definition
Plots multivariate observations across $k$ equiangular radial axes originating from a common center. Useful for comparing capability profiles or balance across $4\text{–}8$ normalized dimensions. Not recommended for precise magnitude reading due to area-distortion effects ($A \propto r^2$).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `axis_count_min` | integer | $3\text{–}5$ | `4` | Minimum radial axes required |
| `axis_count_max` | integer | $6\text{–}10$ | `8` | Maximum radial axes before label crowding |
| `fill_opacity` | alpha | $0.10\text{–}0.35$ | `0.22` | Polygon fill opacity for overlapping series |
| `rings` | integer | $3\text{–}5$ | `4` | Concentric reference grid rings |

## Formula & Procedural Algorithm
Polar-to-Cartesian projection for axis $i \in \{0, \dots, k-1\}$ with normalized value $u_i \in [0, 1]$ and radius $R$:

$$\theta_i = -\frac{\pi}{2} + \frac{2\pi i}{k}, \quad (x_i, y_i) = \left(c_x + u_i R \cos\theta_i,\; c_y + u_i R \sin\theta_i\right)$$

```text
function render_radar_chart(series_list, k_axes, cx, cy, R):
  for ring in 1 .. rings:
    draw_polygon([polar(cx, cy, R * (ring / rings), i, k_axes) for i in 0..k_axes-1], stroke = grid_ink)
  for s in series_list:
    pts = [polar(cx, cy, R * s.norm_values[i], i, k_axes) for i in 0..k_axes-1]
    draw_polygon(pts, fill = s.color, alpha = fill_opacity, stroke = s.color, width = 2)
```

## Grounded References & Standards
- **Leland Wilkinson (2005)**, *The Grammar of Graphics* (Polar coordinate transformations).
- **Cleveland & McGill (1984)**, *Graphical Perception* (Radial/area encoding caveats).
