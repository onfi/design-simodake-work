# Spacing & Grid: Symmetric Perspective Horizon Grid

`@references/03-detailed-style-definition/spacing-and-grid-systems/symmetric-perspective-horizon-grid(horizon_y=0.42, rays=12, depth_rungs=8)`

## Intent & Definition
A bilaterally symmetric one-point perspective spatial lattice anchored to a horizontal datum line ($y_h$) and a central vanishing point $(x_v, y_v)$. Perspective rays radiate symmetrically from the vanishing point to the canvas perimeter while horizontal depth rungs foreshorten hyperbolically toward the horizon, establishing architectural depth, stage framing, and axial monumentality.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Horizon Ratio** | $h_y$ | $0.35 - 0.55$ | Vertical placement of the eye-level horizon line |
| **Vanishing Point** | $(x_v, y_v)$ | $(0.5W, h_y H)$ | Central bilateral convergence origin |
| **Perspective Ray Count** | $N_r$ | $8 - 16$ (even) | Symmetric radial lines from vanishing point to edges |
| **Depth Rung Count** | $K_z$ | $6 - 12$ | Foreshortened horizontal intervals receding toward $y_h$ |

## Formula & Procedural Algorithm

One-point perspective screen projection of depth coordinate $z_k = z_0 + k\Delta z$ ($k \ge 1$) for a ground plane at height $H_{\text{eye}}$ below the horizon:
$$y(z_k) = y_h + \frac{f \cdot H_{\text{eye}}}{z_k}$$

Symmetric ray endpoint on bottom edge ($y = H$) for horizontal ground coordinate $x_m = x_v \pm m \cdot \Delta x$:
$$\mathbf{P}_m(t) = (1 - t)(x_v, y_h) + t(x_m, H), \qquad t \in [0, 1]$$

```text
function compute_perspective_horizon_grid(w, h, horizon_ratio, num_rays, depth_rungs, focal_len):
  xv = w / 2.0
  yh = h * horizon_ratio
  rays = []
  half_rays = num_rays // 2
  for m in range(-half_rays, half_rays + 1):
    edge_x = xv + (m / half_rays) * (w * 0.75)
    rays.append({ start: [xv, yh], end: [edge_x, h] })
  rungs_y = []
  eye_h = h - yh
  for k in range(1, depth_rungs + 1):
    z = 1.0 + k * 0.65
    y_pos = yh + (eye_h * focal_len) / z
    if y_pos <= h:
      rungs_y.append(round(y_pos))
  return { vanishing_point: [xv, yh], rays: rays, rungs_y: rungs_y }
```

## Grounded References & Standards
- **Linear One-Point Perspective Projection**: Classical central vanishing-point geometry with hyperbolic depth foreshortening ($y \propto 1/z$).
- **Architectural Elevation & Stage Framing**: Bilateral symmetry enforcing monumental focal centrality.
