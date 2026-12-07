# Vector Asset: Dot Matrix and Crosshair Backdrop

`@references/04-page-and-asset-production/vectors/dot-matrix-and-crosshair-backdrop(pitch=24, dot_radius=1.2, crosshair_step=4, contrast_floor=45)`

## Intent & Definition
A deterministic, tileable coordinate-plane backdrop combining a regular Cartesian dot matrix with periodic registration crosshairs (`+`) at major intervals. Used behind technical canvases, data dashboards, and architectural layouts to establish spatial rhythm and alignment without visual clutter.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `pitch` | `px` | `12`–`64` | `24` | Center-to-center spacing between adjacent dots |
| `dot_radius` | `px` | `0.5`–`3.0` | `1.2` | Radius of each minor lattice dot |
| `crosshair_step` | integer | `2`–`8` | `4` | Interval (in cells) between major crosshair markers |
| `contrast_floor` | APCA $|L^c|$ | `15`–`60` | `45` | Target luminance contrast against the canvas background |

## Formula & Procedural Algorithm
Let $p = \text{pitch}$ and $N = \text{crosshair\_step}$. The repeating tile has dimensions $W = H = N \cdot p$. For each lattice index $(i, j) \in \{0, \dots, N-1\}^2$, the node center is:
$$(x_{i,j}, y_{i,j}) = \left(i \cdot p + \frac{p}{2},\; j \cdot p + \frac{p}{2}\right)$$
If $i \equiv 0 \pmod N$ and $j \equiv 0 \pmod N$, render a crosshair of arm length $a = 0.25 p$; otherwise render a circle of radius $r = \text{dot\_radius}$.

```text
function build_dot_crosshair_tile(pitch, dot_radius, crosshair_step):
  tile_size = pitch * crosshair_step
  arm = pitch * 0.25
  for j in range(crosshair_step):
    for i in range(crosshair_step):
      cx = i * pitch + pitch * 0.5
      cy = j * pitch + pitch * 0.5
      if (i % crosshair_step == 0) and (j % crosshair_step == 0):
        draw_line(cx - arm, cy, cx + arm, cy)
        draw_line(cx, cy - arm, cx, cy + arm)
      else:
        draw_circle(cx, cy, dot_radius)
  return wrap_in_svg_pattern(width=tile_size, height=tile_size)
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`<pattern>`, `patternUnits="userSpaceOnUse"`).
- **ISO 5457**, *Technical product documentation — Sizes and layout of drawing sheets* (registration and grid reference conventions).
