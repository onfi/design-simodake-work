# DataViz: Sankey and Alluvial Flow

`@references/04-page-and-asset-production/dataviz/sankey-and-alluvial-flow(node_width_px=14, link_opacity=0.35, curvature=0.5)`

## Intent & Definition
Visualizes conserved quantities (flow, budget, user journeys, energy) moving across sequential stages. Node heights and connecting ribbon widths are strictly proportional to flow magnitude, making bottlenecks, splits, and merges immediately legible.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `node_width_px` | px | $8\text{–}24$ | `14` | Width of vertical stage node bars |
| `link_opacity` | alpha | $0.20\text{–}0.55$ | `0.35` | Opacity of connecting flow ribbons |
| `curvature` | ratio | $0.3\text{–}0.7$ | `0.5` | Cubic Bézier horizontal control-point tension |
| `node_pad_px` | px | $6\text{–}20$ | `10` | Vertical spacing between nodes in a column |

## Formula & Procedural Algorithm
For a flow ribbon of value $f$ between source $(x_s, y_s)$ and target $(x_t, y_t)$ with total stage sum $F_{\max}$ and plot height $H$:

$$w = \frac{f}{F_{\max}} H_{\text{avail}}, \quad x_m = x_s + \text{curvature} \cdot (x_t - x_s)$$

```text
function render_sankey(stages, links, plot_rect):
  assign_node_y_positions(stages, plot_rect, node_pad_px)
  for link in links:
    w = link.value * scale_factor
    x_s = link.source.right; x_t = link.target.left
    x_m = x_s + curvature * (x_t - x_s)
    draw_cubic_ribbon((x_s, link.y_s), (x_m, link.y_s), (x_m, link.y_t), (x_t, link.y_t), width = w, alpha = link_opacity)
  for node in stages.all_nodes():
    draw_rect(node.x, node.y, node_width_px, node.height, fill = node.color)
```

## Grounded References & Standards
- **Matthew H. Sankey (1898)**, *Thermal Efficiency of Steam Engines* (Original flow-width proportionality).
- **Financial Times**, *Visual Vocabulary* (Flow & Network Relationships).
