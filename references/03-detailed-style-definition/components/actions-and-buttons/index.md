# Component Deep-Dive: Actions & Buttons

`@references/03-detailed-style-definition/components/actions-and-buttons(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function render_button_state(btn, state):
  if state == "loading":
    lock_width(btn.measured_w)   // Prevent CLS
    disable_pointer_events(btn)
  assert btn.hitbox_w >= 44 and btn.hitbox_h >= 44
```

## Grounded References & Standards
- **W3C**, *WCAG 2.2 SC 2.5.8* & *SC 2.5.5* Target Size.
- **Fitts (1954) & MacKenzie (1992)**, Shannon formulation $\text{ID} = \log_2(D/W + 1)$.
