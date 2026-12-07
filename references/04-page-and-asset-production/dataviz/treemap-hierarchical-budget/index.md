# DataViz: Treemap Hierarchical Budget

`@references/04-page-and-asset-production/dataviz/treemap-hierarchical-budget(algorithm=squarified, padding_px=2, min_label_area_px2=2400)`

## Intent & Definition
Displays hierarchical part-to-whole quantities (e.g., budget allocations, disk usage, portfolio weights) as nested rectangles whose areas are strictly proportional to node values. Uses the squarified tiling algorithm to keep rectangle aspect ratios close to $1:1$, improving area judgment and label legibility.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `algorithm` | enum | `squarified \| slice_and_dice` | `squarified` | Space-filling subdivision strategy |
| `padding_px` | px | $1\text{–}6$ | `2` | Inner margin between sibling rectangles |
| `min_label_area_px2` | $\text{px}^2$ | $1200\text{–}4000$ | `2400` | Minimum cell area required to render text |
| `max_depth` | integer | $1\text{–}3$ | `2` | Maximum visible hierarchy depth |

## Formula & Procedural Algorithm
For node $i$ with value $v_i$ inside parent rectangle of area $A_{\text{parent}}$ and total value $V_{\text{parent}}$:

$$A_i = \frac{v_i}{V_{\text{parent}}} A_{\text{parent}}, \quad \text{aspect}(w, h) = \max\left(\frac{w}{h}, \frac{h}{w}\right) \to 1$$

```text
function squarify(children, rect):
  sort_descending(children, key = value)
  row = []
  for node in children:
    if improves_aspect_ratio(row + [node], rect):
      row.append(node)
    else:
      remaining_rect = layout_row(row, rect)
      squarify(remaining_nodes, remaining_rect)
      return
  layout_row(row, rect)
```

## Grounded References & Standards
- **Ben Shneiderman (1992)**, *Tree Visualization with Tree-Maps: 2-d Space-Filling Approach* (ACM TOG).
- **Mark Bruls, Kees Huizing & Jarke J. van Wijk (2000)**, *Squarified Treemaps* (Eurographics).
