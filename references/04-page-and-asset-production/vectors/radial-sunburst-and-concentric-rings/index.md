# Vector Asset: Radial Sunburst and Concentric Rings

`@references/04-page-and-asset-production/vectors/radial-sunburst-and-concentric-rings(ring_count=6, ray_count=24, inner_radius=32, outer_radius=240)`

## Intent & Definition
A polar coordinate system combining concentric measurement rings with equiangular radial rays. Used for radar/telemetry backdrops, focal hero halos, and circular dial gauges.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `ring_count` | integer | `2`–`16` | `6` | Number of concentric circles |
| `ray_count` | integer | `6`–`72` | `24` | Number of radial spokes around $360^\circ$ |
| `inner_radius` | `px` | `8`–`120` | `32` | Starting radius of the innermost ring and ray origin |
| `outer_radius` | `px` | `64`–`600` | `240` | Outer bounding radius of the system |

## Formula & Procedural Algorithm
Let $R_{\text{in}} = \text{inner\_radius}$ and $R_{\text{out}} = \text{outer\_radius}$. For ring index $k \in \{0, \dots, N_r - 1\}$, the radius is:
$$r_k = R_{\text{in}} + \frac{k}{N_r - 1}(R_{\text{out}} - R_{\text{in}})$$
For ray index $j \in \{0, \dots, N_\theta - 1\}$, the angle is $\theta_j = \frac{2\pi j}{N_\theta}$, spanning from $(R_{\text{in}}\cos\theta_j, R_{\text{in}}\sin\theta_j)$ to $(R_{\text{out}}\cos\theta_j, R_{\text{out}}\sin\theta_j)$.

```text
function draw_radial_system(cx, cy, ring_count, ray_count, r_in, r_out):
  for k in range(ring_count):
    r = r_in + (k / max(1, ring_count - 1)) * (r_out - r_in)
    draw_circle(cx, cy, r, fill="none")
  for j in range(ray_count):
    theta = (2 * PI * j) / ray_count
    draw_line(cx + r_in * cos(theta), cy + r_in * sin(theta),
              cx + r_out * cos(theta), cy + r_out * sin(theta))
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`<circle>`, `<line>`, `<g transform="translate(...)">`).
