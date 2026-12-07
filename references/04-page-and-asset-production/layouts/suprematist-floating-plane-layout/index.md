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
On the normalized unit canvas $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH)$), each floating plane $i \in \{1, \dots, n\}$ begins as $R_i = [x_{i,0}, x_{i,1}] \times [y_{i,0}, y_{i,1}] \subset \Omega$ and is placed via a rigid similarity transform with rotation $\theta_i \in \{\text{tilt\_deg}, -0.5 \cdot \text{tilt\_deg}\}$:
$$R'_i = \lambda_i \mathbf{R}(\theta_i)(R_i - \mathbf{c}_i) + \mathbf{c}_i + \mathbf{t}_i$$
Subject to the negative-space budget and optical-center first-moment equilibrium at $(0.50, 0.46) \in \Omega$:
$$\sum_{i=1}^{n} \mu(R'_i) \le 1 - r_{\text{void}}, \quad \mathbf{c}_{\text{mass}} = \frac{\sum_{i=1}^{n} \mu(R'_i) \rho_i \mathbf{c}'_i}{\sum_{i=1}^{n} \mu(R'_i) \rho_i} \approx (0.50,\; 0.46)$$

```text
function layout_suprematist_planes(W, H, void_ratio, plane_count, tilt_deg):
  target_mu = 1.0 - void_ratio                 # normalized area budget on Omega = [0, 1]^2
  planes = distribute_normalized_rects(target_mu, plane_count)
  for i in range(plane_count):
    theta = deg_to_rad(tilt_deg if i % 2 == 0 else -0.5 * tilt_deg)
    planes[i] = rotate_around_centroid(planes[i], theta)
  shift_to_optical_center(planes, target_c=(0.50, 0.46))
  return [scale(P, W, H) for P in planes]
```

## Grounded References & Standards
- **Non-Objective Planar Equilibrium**, first-moment area-density balancing across asymmetric negative space.
- **Optical Center Calibration**, vertical offset ($0.46 H$) compensating for human visual-gravity bias.
