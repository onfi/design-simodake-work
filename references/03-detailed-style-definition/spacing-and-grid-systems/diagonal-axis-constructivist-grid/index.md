# Spacing & Grid: Diagonal-Axis Constructivist Grid

`@references/03-detailed-style-definition/spacing-and-grid-systems/diagonal-axis-constructivist-grid(theta=30deg, spine_w=24px, gutter=16px)`

## Intent & Definition
A dynamic, non-orthogonal layout architecture built around a primary rotated coordinate axis ($\theta \neq 0^\circ, 90^\circ$) and its perpendicular counter-axis. By tilting typographic bands, structural bars, and media frames along a shared diagonal spine, the grid generates kinetic visual momentum, directional hierarchy, and sharp triangular negative-space pockets while keeping all rotated elements mathematically aligned to one unified affine frame.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Axis Rotation Angle** | $\theta$ | $30^\circ$ ($15^\circ - 45^\circ$ or $-45^\circ - -15^\circ$) | Primary diagonal tilt relative to horizontal |
| **Primary Spine Width** | $W_{\text{spine}}$ | $24\text{ px} - 64\text{ px}$ | Structural anchor bar or headline track width |
| **Track Gutter** | $G$ | $12\text{ px} - 24\text{ px}$ | Perpendicular separation between parallel diagonal bands |
| **Viewport Aspect** | $W \times H$ | Canvas bounds | Clipping boundary for rotated band intersections |

## Formula & Procedural Algorithm

2D affine rotation of local grid coordinates $(u, v)$ around anchor $(x_0, y_0)$ by angle $\theta$:
$$x = x_0 + u\cos\theta - v\sin\theta, \qquad y = y_0 + u\sin\theta + v\cos\theta$$

Minimum diagonal band length $L_{\text{diag}}$ required to span a rectangular canvas $W \times H$ without exposed corners:
$$L_{\text{diag}} = |W\cos\theta| + |H\sin\theta|$$

```text
function compute_diagonal_grid(canvas_w, canvas_h, theta_deg, spine_w, gutter, num_bands):
  theta = deg_to_rad(theta_deg)
  cx = canvas_w / 2.0
  cy = canvas_h / 2.0
  diag_span = abs(canvas_w * cos(theta)) + abs(canvas_h * sin(theta))
  bands = []
  for i in range(num_bands):
    offset_v = (i - (num_bands - 1) / 2.0) * (spine_w + gutter)
    bands.append({
      anchor_x: cx - offset_v * sin(theta),
      anchor_y: cy + offset_v * cos(theta),
      length: diag_span,
      thickness: spine_w,
      angle_deg: theta_deg
    })
  return bands
```

## Grounded References & Standards
- **Constructivist Diagonal Composition**: Dynamic angular structuralism using intersecting bars, wedges, and tilted typographic planes.
- **2D Affine Transformation Geometry**: Orthogonal basis rotation preserving parallel track spacing under canvas clipping.
