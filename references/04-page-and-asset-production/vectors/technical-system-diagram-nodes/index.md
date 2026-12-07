# Vector Asset: Technical System Diagram Nodes

`@references/04-page-and-asset-production/vectors/technical-system-diagram-nodes(node_width=160, node_height=64, corner_radius=8, port_radius=4)`

## Intent & Definition
A standardized schematic node grammar for architecture diagrams, state machines, and pipeline graphs. Each node pairs a bounded container, header/body typography slots, and explicit input/output port anchors aligned to a consistent grid.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `node_width` | `px` | `120`–`280` | `160` | Outer width of the node bounding box |
| `node_height` | `px` | `48`–`120` | `64` | Outer height of the node bounding box |
| `corner_radius` | `px` | `0`–`16` | `8` | Border radius of the node container |
| `port_radius` | `px` | `2.5`–`6.0` | `4.0` | Radius of circular connection ports on node edges |

## Formula & Procedural Algorithm
Given a node at $(x_0, y_0)$ with dimensions $(W, H)$ and $P_{\text{in}}$ input ports on the left edge ($x = x_0$) and $P_{\text{out}}$ output ports on the right edge ($x = x_0 + W$), the $k$-th port ($1 \le k \le P$) is distributed evenly along the vertical axis:
$$y_k = y_0 + \frac{k}{P + 1} \cdot H$$

```text
function draw_system_node(x0, y0, W, H, corner_r, n_in, n_out, port_r):
  draw_rounded_rect(x0, y0, W, H, rx=corner_r)
  for k in range(1, n_in + 1):
    py = y0 + (k / (n_in + 1)) * H
    draw_circle(x0, py, port_r)
  for k in range(1, n_out + 1):
    py = y0 + (k / (n_out + 1)) * H
    draw_circle(x0 + W, py, port_r)
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`<rect>`, `<circle>`, `<g>`).
- **ISO/IEC 19510**, *Information technology — Business Process Model and Notation* (node-and-port diagramming conventions).
