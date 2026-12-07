# Spacing & Grid: Vorticist Acute Wedge Grid

`@references/03-detailed-style-definition/spacing-and-grid-systems/vorticist-acute-wedge-grid(apex_x=0.82, apex_y=0.35, wedge_count=5)`

## Intent & Definition
An aggressive, directional layout system composed of acute angular wedges ($\alpha \in [8^\circ, 35^\circ]$) converging toward an eccentric apex inside or just outside the canvas. Unlike calm orthogonal grids, intersecting rays slice the frame into sharp triangular and trapezoidal shards that channel eye movement rapidly toward the focal apex.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Eccentric Apex** | $(x_a, y_a)$ | $(0.82W, 0.35H)$ (normalized $[0, 1.2]$) | Convergence point of all directional rays |
| **Wedge Aperture** | $\alpha_i$ | $8^\circ - 35^\circ$ | Acute angular span of each structural wedge |
| **Wedge Count** | $N_w$ | $3 - 7$ | Number of primary angular shards |
| **Shard Gap Angle** | $\delta_\alpha$ | $2^\circ - 6^\circ$ | Negative-space angular separation between wedges |

## Formula & Procedural Algorithm

Ray vector from eccentric apex $(x_a, y_a)$ at bearing $\phi_i$:
$$\mathbf{r}_i(t) = (x_a + t\cos\phi_i,\ y_a + t\sin\phi_i), \qquad t \ge 0$$

Wedge $i$ spans $[\phi_i, \phi_i + \alpha_i]$ with inter-wedge separation $\delta_\alpha$:
$$\phi_{i+1} = \phi_i + \alpha_i + \delta_\alpha$$

```text
function compute_acute_wedge_grid(canvas_w, canvas_h, apex_nx, apex_ny, base_deg, wedge_angles, gap_deg):
  ax = apex_nx * canvas_w
  ay = apex_ny * canvas_h
  max_ray = hypot(canvas_w, canvas_h) * 1.5
  wedges = []
  cursor = base_deg
  for alpha in wedge_angles:
    a1 = deg_to_rad(cursor)
    a2 = deg_to_rad(cursor + alpha)
    wedges.append({
      apex: [ax, ay],
      p1: [ax + max_ray * cos(a1), ay + max_ray * sin(a1)],
      p2: [ax + max_ray * cos(a2), ay + max_ray * sin(a2)],
      aperture_deg: alpha
    })
    cursor += alpha + gap_deg
  return wedges
```

## Grounded References & Standards
- **Early-Modernist Angular Dynamism**: High-velocity diagonal wedge compositions and eccentric focal convergence.
- **Projective Ray-Intersection Geometry**: Acute angular sectors clipped against rectangular viewport boundaries.
