# Vector Asset: Vorticist Razor Diagonal Rays

`@references/04-page-and-asset-production/vectors/vorticist-razor-diagonal-rays(ray_count=12, apex_x=0.25, apex_y=0.75, taper_ratio=0.12)`

## Intent & Definition
An asymmetric radial fan of razor-sharp, tapered polygonal shards converging toward an off-center focal apex. Generates kinetic velocity and stark angular contrast for hero backdrops, split-screen transitions, and kinetic editorial frames.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `ray_count` | integer | `4`–`36` | `12` | Number of alternating razor shards in the fan |
| `apex_x` | normalized | `0.0`–`1.0` | `0.25` | Normalized horizontal position of the convergence apex |
| `apex_y` | normalized | `0.0`–`1.0` | `0.75` | Normalized vertical position of the convergence apex |
| `taper_ratio` | ratio | `0.02`–`0.4` | `0.12` | Ratio of inner shard width to outer perimeter arc width |

## Formula & Procedural Algorithm
Given viewport $(W, H)$ and apex $\mathbf{a} = (x_a W, y_a H)$, let $D = \sqrt{W^2 + H^2}$ be the bounding diagonal. For shard $k \in \{0, \dots, N-1\}$ across angular span $[\theta_{\min}, \theta_{\max}]$, define center angle $\theta_k$ and angular half-width $\delta_k$:
$$\theta_k = \theta_{\min} + \frac{k}{N - 1}(\theta_{\max} - \theta_{\min})$$
Each shard is a 4-vertex tapered quadrilateral spanning from inner radius $r_{\text{in}} = \rho \cdot 0.15 D$ (where $\rho = \text{taper\_ratio}$) to outer radius $r_{\text{out}} = 1.2 D$, with inner half-angle $\rho \delta_k$ and outer half-angle $\delta_k$:
$$\mathbf{v}_{1,2} = \mathbf{a} + r_{\text{in}} (\cos(\theta_k \mp \rho\delta_k), \sin(\theta_k \mp \rho\delta_k))$$
$$\mathbf{v}_{3,4} = \mathbf{a} + r_{\text{out}} (\cos(\theta_k \pm \delta_k), \sin(\theta_k \pm \delta_k))$$

```text
function generate_razor_rays(W, H, ray_count, apex_x, apex_y, taper_ratio):
  ax = apex_x * W; ay = apex_y * H
  D = hypot(W, H)
  r_in = taper_ratio * 0.15 * D
  r_out = 1.2 * D
  theta_min = -PI * 0.45; theta_max = PI * 0.15
  step = (theta_max - theta_min) / max(1, ray_count - 1)
  delta = step * 0.34
  for k in range(ray_count):
    theta = theta_min + k * step
    p1 = (ax + r_in * cos(theta - taper_ratio * delta), ay + r_in * sin(theta - taper_ratio * delta))
    p2 = (ax + r_in * cos(theta + taper_ratio * delta), ay + r_in * sin(theta + taper_ratio * delta))
    p3 = (ax + r_out * cos(theta + delta), ay + r_out * sin(theta + delta))
    p4 = (ax + r_out * cos(theta - delta), ay + r_out * sin(theta - delta))
    draw_polygon([p1, p2, p3, p4])
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`<polygon>`, `<clipPath>`, `viewBox` clipping).
- **Projective & Polar Geometry**, *Convergent Pencil of Lines and Perspective Foreshortening*.
