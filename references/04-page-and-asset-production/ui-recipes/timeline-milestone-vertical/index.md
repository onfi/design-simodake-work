# UI Recipe: Timeline Milestone Vertical

`@references/04-page-and-asset-production/ui-recipes/timeline-milestone-vertical(rail_width_dp=2, node_dp=12, item_gap_dp=32)`

## Intent & Definition
Chronicles product milestones or process phases along a continuous vertical rail with aligned date markers and status nodes.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rail_width_dp` | dp | $1$–$4$ | `2` | Stroke width of the vertical connecting rail |
| `node_dp` | dp | $10$–$16$ | `12` | Diameter of each milestone node on the rail |
| `item_gap_dp` | dp | $24$–$48$ | `32` | Vertical spacing between milestone entries |

## Formula & Procedural Algorithm
$$ x_{\text{rail}} = x_{\text{node\_center}}, \quad y_{i+1} = y_i + H_i + \text{item\_gap\_dp} $$

```text
function render_vertical_timeline(milestones, rail_w = 2, node_dp = 12):
  draw_vertical_rail(width = rail_w)
  for m in milestones:
    draw_node(size = node_dp, active = m.is_current)
    draw_milestone_content(m.date, m.title, m.description, gap = 32)
```

## Grounded References & Standards
- **Nielsen Norman Group (NN/g)**, *Vertical Timelines & Chronological Scannability*.
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (visual alignment).
