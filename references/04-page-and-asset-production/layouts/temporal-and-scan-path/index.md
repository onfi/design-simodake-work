# Layout Deep-Dive: Temporal & Scan-Path

`@references/04-page-and-asset-production/layouts/temporal-and-scan-path(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function update_scrollytelling(scroll_y, start_y, end_y, steps):
  t = clamp(0, (scroll_y - start_y) / (end_y - start_y), 1)
  active_idx = min(len(steps) - 1, floor(t * len(steps)))
  return steps[active_idx]
```

## Grounded References & Standards
- **Nielsen Norman Group (NN/g)**, *F-Shaped Pattern of Reading on the Web*.
- **W3C**, *CSS Media Queries Level 5* (`prefers-reduced-motion` for scrollytelling).
