# Vector Asset: Dotted Leader and Calligraphic Arrow

`@references/04-page-and-asset-production/vectors/dotted-leader-and-calligraphic-arrow(dot_pitch=8, dot_radius=1.5, curve_bow=0.25, head_length=14)`

## Intent & Definition
An editorial annotation leader pairing evenly spaced circular dots along a curved arc with a tapered, calligraphic barbed arrowhead. Guides eye flow between UI callouts, diagrams, and annotated product features.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `dot_pitch` | `px` | `4`–`20` | `8` | Arc-length spacing between successive leader dots |
| `dot_radius` | `px` | `0.8`–`4.0` | `1.5` | Radius of each discrete circular dot |
| `curve_bow` | ratio | `-0.6`–`0.6` | `0.25` | Perpendicular quadratic Bézier bow relative to chord length |
| `head_length` | `px` | `8`–`28` | `14` | Length of the terminal calligraphic arrowhead |

## Formula & Procedural Algorithm
Given endpoints $\mathbf{p}_0, \mathbf{p}_2$, chord $\mathbf{v} = \mathbf{p}_2 - \mathbf{p}_0$ of length $L = \|\mathbf{v}\|$, and unit normal $\hat{\mathbf{n}} = (-v_y, v_x)/L$, place the quadratic control point at $\mathbf{p}_1 = \frac{1}{2}(\mathbf{p}_0 + \mathbf{p}_2) + \text{curve\_bow} \cdot L \hat{\mathbf{n}}$. Sample arc-length table $s(t)$ to place dots at uniform intervals $k \cdot \text{dot\_pitch}$ up to $s_{\max} - \text{head\_length}$. Align the arrowhead to the terminal unit tangent:
$$\hat{\mathbf{T}}(1) = \frac{\mathbf{p}_2 - \mathbf{p}_1}{\|\mathbf{p}_2 - \mathbf{p}_1\|}$$

```text
function draw_dotted_leader_arrow(p0, p2, pitch, dot_r, bow, head_len):
  vx = p2[0] - p0[0]; vy = p2[1] - p0[1]
  L = hypot(vx, vy)
  nx = -vy / L; ny = vx / L
  p1 = ((p0[0] + p2[0]) * 0.5 + bow * L * nx, (p0[1] + p2[1]) * 0.5 + bow * L * ny)

  lut = build_arc_length_lut(p0, p1, p2, steps=128)
  total_s = lut[-1].s
  s = 0.0
  while s <= total_s - head_len:
    pt = sample_lut_at_s(lut, s)
    draw_circle(pt[0], pt[1], dot_r)
    s += pitch

  tx, ty = normalize(p2[0] - p1[0], p2[1] - p1[1])
  draw_calligraphic_head(tip=p2, dir=(tx, ty), length=head_len)
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`<circle>`, `<path>`, `<marker>`).
- **Arc-Length Parameterization**, *Piecewise-Linear Lookup Table (LUT) Reparameterization of Quadratic Béziers*.
