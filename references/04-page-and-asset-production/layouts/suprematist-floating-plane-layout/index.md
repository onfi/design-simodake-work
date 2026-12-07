# Layout: Suprematist Floating Plane

`@references/04-page-and-asset-production/layouts/suprematist-floating-plane-layout(void_ratio=0.62, plane_count=5, tilt_deg=18)`

## Intent & Definition
Non-objective spatial composition suspending crisp geometric planes (rectangles, bars, circles, crosses) in an asymmetric void with zero-gravity equilibrium, relying on area-weight balance and angular counter-tension rather than an orthogonal grid.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `void_ratio` | ratio | $0.45\text{–}0.80$ | `0.62` | Target proportion of unobstructed negative-space canvas |
| `plane_count` | integer | $3\text{–}9$ | `5` | Number of primary geometric planes in the composition |
| `tilt_deg` | degrees | $-35\text{–}35$ | `18` | Dominant angular inclination of floating rectangular planes |

## Formula & Procedural Algorithm
$$\mathbf{c}_{\text{mass}} = \frac{\sum_{i=1}^{n} A_i \rho_i \mathbf{c}_i}{\sum_{i=1}^{n} A_i \rho_i} \approx (0.50 W,\; 0.46 H), \quad \sum_{i=1}^{n} A_i \le (1 - r_{\text{void}}) W H$$

```text
function layout_suprematist_planes(W, H, void_ratio, plane_count, tilt_deg):
  target_area = (1.0 - void_ratio) * W * H
  planes = distribute_geometric_areas(target_area, plane_count)
  for i in range(plane_count):
    angle = tilt_deg if i % 2 == 0 else -0.5 * tilt_deg
    planes[i].rotate(deg_to_rad(angle))
  shift_to_optical_center(planes, target_cx=0.50 * W, target_cy=0.46 * H)
  return planes
```

## Grounded References & Standards
- **Non-Objective Planar Equilibrium**, first-moment area-density balancing across asymmetric negative space.
- **Optical Center Calibration**, vertical offset ($0.46 H$) compensating for human visual-gravity bias.
