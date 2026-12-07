# Vector Asset: Halftone Dot Gradient Pattern

`@references/04-page-and-asset-production/vectors/halftone-dot-gradient-pattern(cell_size=12, angle_deg=45, min_radius=0.5, max_radius=5.2)`

## Intent & Definition
A deterministic vector halftone screen that modulates circle radii across a rotated lattice according to a scalar luminance or distance field. Produces crisp, resolution-independent print-inspired tonal transitions for editorial accents, masked hero shapes, and data-driven shading.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cell_size` | `px` | `6`–`32` | `12` | Lattice spacing between halftone dot centers |
| `angle_deg` | degrees | `0`–`90` | `45` | Screen rotation angle relative to the horizontal axis |
| `min_radius` | `px` | `0.0`–`2.0` | `0.5` | Minimum dot radius at $t = 0$ |
| `max_radius` | `px` | `2.0`–`15.0` | `5.2` | Maximum dot radius at $t = 1$ (capped below $0.48 \cdot \text{cell\_size}$) |

## Formula & Procedural Algorithm
Given a normalized tone field $t(x, y) \in [0, 1]$ (for example, a linear ramp along axis $\mathbf{u} = (\cos\theta, \sin\theta)$), dot area scales linearly with tone, so radius scales with $\sqrt{t}$:
$$r(x, y) = r_{\min} + (r_{\max} - r_{\min}) \sqrt{\operatorname{clamp}(t(x, y), 0, 1)}$$
Lattice points $(i, j)$ are rotated by $\theta = \text{angle\_deg} \cdot \frac{\pi}{180}$:
$$(x_{i,j}, y_{i,j}) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix} \begin{pmatrix} i \cdot s \\ j \cdot s \end{pmatrix}$$

```text
function generate_halftone_field(width, height, cell_size, angle_deg, min_r, max_r):
  theta = deg_to_rad(angle_deg)
  diag = ceil(hypot(width, height) / cell_size)
  for i in range(-diag, diag + 1):
    for j in range(-diag, diag + 1):
      x = (i * cell_size) * cos(theta) - (j * cell_size) * sin(theta) + width * 0.5
      y = (i * cell_size) * sin(theta) + (j * cell_size) * cos(theta) + height * 0.5
      if 0 <= x <= width and 0 <= y <= height:
        t = clamp(x / width, 0.0, 1.0)
        r = min_r + (max_r - min_r) * sqrt(t)
        if r > 0.1:
          draw_circle(x, y, r)
```

## Grounded References & Standards
- **Robert Ulichney (1987)**, *Digital Halftoning* (clustered-dot screen geometry and $45^\circ$ perceptual angle).
- **W3C**, *SVG 2 Specification* (`<circle>`, `<clipPath>`, `<mask>`).
