# Vector Asset: Curved Connector Flow Arrows

`@references/04-page-and-asset-production/vectors/curved-connector-flow-arrows(curvature=0.5, arrow_size=8, stroke_width=1.75)`

## Intent & Definition
Smooth $C^1$-continuous cubic Bézier connectors with directional `<marker>` arrowheads for linking diagram nodes, flowcharts, and annotated UI callouts without sharp orthogonal kinks.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `curvature` | ratio | `0.2`–`1.0` | `0.5` | Horizontal tangent handle weight relative to $\Delta x$ |
| `arrow_size` | `px` | `4`–`16` | `8` | Width and height of the directional arrowhead marker |
| `stroke_width` | `px` | `1.0`–`4.0` | `1.75` | Connector path stroke width |

## Formula & Procedural Algorithm
Given start anchor $\mathbf{P}_0 = (x_0, y_0)$ and end anchor $\mathbf{P}_3 = (x_3, y_3)$ with horizontal span $\Delta x = |x_3 - x_0|$ and tangent offset $d = \max(24, \text{curvature} \cdot \Delta x)$, the cubic Bézier control points are:
$$\mathbf{P}_1 = (x_0 + d,\; y_0), \qquad \mathbf{P}_2 = (x_3 - d,\; y_3)$$
This guarantees horizontal tangents at both ports ($\frac{dy}{dx} = 0$ at $t=0$ and $t=1$).

```text
function draw_curved_connector(x0, y0, x3, y3, curvature):
  d = max(24, curvature * abs(x3 - x0))
  p1 = (x0 + d, y0)
  p2 = (x3 - d, y3)
  emit_cubic_bezier((x0, y0), p1, p2, (x3, y3), marker_end="url(#arrow)")
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`<path>` cubic Bézier `C` command, `<marker orient="auto">`).
