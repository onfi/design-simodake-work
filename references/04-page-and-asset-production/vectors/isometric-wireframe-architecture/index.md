# Vector Asset: Isometric Wireframe Architecture

`@references/04-page-and-asset-production/vectors/isometric-wireframe-architecture(unit_scale=32, elevation_ratio=1.0, stroke_width=1.25)`

## Intent & Definition
An orthographic isometric projection system for rendering modular 3D-like architectural blocks, layered stacks, and exploded system views in pure 2D vector space. Preserves parallel edges and exact geometric ratios without perspective distortion.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `unit_scale` | `px` | `16`–`64` | `32` | Projected length of one isometric unit along $x$ and $y$ |
| `elevation_ratio` | multiplier | `0.5`–`2.0` | `1.0` | Vertical $z$-axis scaling factor |
| `stroke_width` | `px` | `0.75`–`2.5` | `1.25` | Uniform wireframe stroke thickness |

## Formula & Procedural Algorithm
For any 3D grid coordinate $(u, v, w)$ in isometric space with $\alpha = 30^\circ$ ($\cos 30^\circ = \frac{\sqrt{3}}{2} \approx 0.866025$, $\sin 30^\circ = 0.5$), the 2D screen projection $(x, y)$ is:
$$x = (u - v) \cdot s \cdot \cos 30^\circ, \qquad y = (u + v) \cdot s \cdot \sin 30^\circ - w \cdot s \cdot e$$
where $s = \text{unit\_scale}$ and $e = \text{elevation\_ratio}$.

```text
function iso_project(u, v, w, unit_scale, elevation_ratio):
  cos30 = 0.8660254
  sin30 = 0.5
  x = (u - v) * unit_scale * cos30
  y = (u + v) * unit_scale * sin30 - w * unit_scale * elevation_ratio
  return (x, y)

function draw_iso_box(u, v, w, du, dv, dw):
  // Project 8 corners via iso_project and emit top, left, and right face polygons
  top_face = [iso_project(u, v, w+dw), iso_project(u+du, v, w+dw), iso_project(u+du, v+dv, w+dw), iso_project(u, v+dv, w+dw)]
  draw_polygon(top_face)
```

## Grounded References & Standards
- **ISO 5456-3**, *Technical drawings — Projection methods — Part 3: Axonometric representations*.
- **W3C**, *SVG 2 Specification* (`<polygon>`, `<path>`, `stroke-linejoin="round"`).
