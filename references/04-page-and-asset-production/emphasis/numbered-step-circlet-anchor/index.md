# Emphasis: Numbered Step Circlet Anchor

`@references/04-page-and-asset-production/emphasis/numbered-step-circlet-anchor(circlet_size_px=32, connector_width_px=2, gap_px=12)`

## Intent & Definition
Anchors sequential steps or process milestones with a crisp circular numeral badge, optionally linked by a vertical or horizontal connector line to guide reading order.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `circlet_size_px` | `px` | $24\text{–}44$ | `32` | Diameter of the circular step badge |
| `connector_width_px` | `px` | $1\text{–}3$ | `2` | Stroke width of the linking rail |
| `gap_px` | `px` | $8\text{–}20$ | `12` | Horizontal gap between circlet and step title |

## Formula & Procedural Algorithm
Each circlet centers at $(x_0 + r, y_i)$ with radius $r = d_{\text{circlet}} / 2$; the connector spans from $y_i + r$ to $y_{i+1} - r$:
$$y_{\text{rail\_start}} = y_i + r, \quad y_{\text{rail\_end}} = y_{i+1} - r$$

```text
function draw_step_circlets(steps, x0, circlet_d = 32, rail_w = 2):
  r = circlet_d / 2
  for i, step in enumerate(steps):
    draw_circle(x0 + r, step.y, r, fill = accent_container)
    draw_centered_text(x0 + r, step.y, str(i + 1))
    if i < len(steps) - 1:
      draw_line(x0 + r, step.y + r, x0 + r, steps[i + 1].y - r, width = rail_w)
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (Sequential hierarchy and visual anchors).
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ for numeral legibility inside circlets).
