# Vector Asset: Blueprint Drafting Grid Overlay

`@references/04-page-and-asset-production/vectors/blueprint-drafting-grid-overlay(minor_step=16, major_every=5, minor_opacity=0.12, major_opacity=0.28)`

## Intent & Definition
A dual-hierarchy orthogonal drafting grid featuring fine minor subdivisions nested inside heavier major structural lines. Designed for engineering schematics, layout inspection overlays, and technical hero backdrops where proportional scale must remain legible at any zoom level.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `minor_step` | `px` | `8`–`32` | `16` | Distance between adjacent minor grid lines |
| `major_every` | integer | `4`–`10` | `5` | Number of minor cells per major grid cell |
| `minor_opacity` | ratio | `0.05`–`0.25` | `0.12` | Stroke opacity of minor subdivision lines |
| `major_opacity` | ratio | `0.15`–`0.50` | `0.28` | Stroke opacity of major boundary lines |

## Formula & Procedural Algorithm
Let $s = \text{minor\_step}$ and $k = \text{major\_every}$. The repeating tile size is $T = k \cdot s$. Minor lines are placed at $x = m \cdot s$ and $y = m \cdot s$ for $m \in \{1, \dots, k-1\}$, while major lines sit on the tile perimeter $x = 0$ and $y = 0$ with stroke width $w_{\text{major}} = 2 \cdot w_{\text{minor}}$:
$$T = k \cdot s, \qquad x_m = m \cdot s \quad (1 \le m < k)$$

```text
function build_drafting_grid_tile(minor_step, major_every, minor_opacity, major_opacity):
  T = minor_step * major_every
  for m in range(1, major_every):
    pos = m * minor_step
    draw_line(pos, 0, pos, T, stroke_width=0.5, opacity=minor_opacity)
    draw_line(0, pos, T, pos, stroke_width=0.5, opacity=minor_opacity)
  draw_line(0, 0, 0, T, stroke_width=1.0, opacity=major_opacity)
  draw_line(0, 0, T, 0, stroke_width=1.0, opacity=major_opacity)
  return wrap_in_svg_pattern(width=T, height=T)
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`<pattern>`, `shape-rendering="crispEdges"`).
- **ISO 128-20**, *Technical drawings — General principles of presentation — Basic conventions for lines*.
