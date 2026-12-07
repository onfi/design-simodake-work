# Component: Primary CTA Button

`@references/03-detailed-style-definition/components/primary-cta-button(min_height_dp=44, contrast_floor=75, radius_px=8)`

## Intent & Definition
- High-emphasis call-to-action button representing the single highest-priority user action within a viewport section or form.
- Enforces strict visual uniqueness (at most 1 Primary CTA per section), tactile press feedback ($\le 100\text{ ms}$), and width-locked loading states to prevent layout shift.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `min_height_dp` | dp | $40$–$56$ | `44` | Minimum touch target height (WCAG 2.2 SC 2.5.5) |
| `contrast_floor` | APCA $|L^c|$ | $60$–$105$ | `75` | Minimum label-to-fill luminance contrast |
| `radius_px` | px | $0$–$999$ | `8` | Corner radius aligned to surface elevation system |

## Formula & Procedural Algorithm
Target hitbox and horizontal padding scale with label length $L_{\text{text}}$ and minimum touch area $A_{\min} = 44 \times 44\text{ dp}^2$:
$$W_{\text{btn}} = \max\left(44,\; W_{\text{text}} + 2 P_x\right), \quad P_x = 1.5 \cdot H_{\text{btn}} \cdot 0.35$$

```text
function render_primary_cta(label, state, min_h = 44, contrast_floor = 75):
  assert count_primary_in_section() <= 1
  w_locked = measure_text(label) + 40
  if state == "loading":
    render_spinner(width = w_locked, height = min_h)
  elif state == "focus_visible":
    draw_focus_ring(offset = 2, width = 2, contrast >= 3.0)
  else:
    draw_filled_button(w = w_locked, h = min_h, apca_min = contrast_floor)
```

## Grounded References & Standards
- **W3C**, *WCAG 2.2 SC 2.5.5 Target Size (Enhanced)* & *SC 2.4.7 Focus Visible*.
- **Andrew Somers / Myndex**, *APCA Contrast Guidelines* ($|L^c| \ge 75$ for primary interactive labels).
