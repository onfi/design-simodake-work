# Component Deep-Dive: Overlays & Feedback

`@references/03-detailed-style-definition/components/overlays-and-feedback(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function trap_modal_focus(modal, key, focusable_els):
  if key == "Escape": return close_modal(modal, restore_focus = modal.opener)
  if key == "Tab":    cycle_focus_within(focusable_els)
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA APG* (Dialog Modal, Alert, Live Regions).
- **Nielsen (1993)**, response-time feedback thresholds ($0.1\text{ s} / 1.0\text{ s} / 10\text{ s}$).
