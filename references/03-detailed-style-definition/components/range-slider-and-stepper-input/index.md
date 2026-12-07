# Component: Range Slider and Stepper Input

`@references/03-detailed-style-definition/components/range-slider-and-stepper-input(thumb_dp=20, track_height_px=6, step_size=1)`

## Intent & Definition
- Continuous or discrete numeric adjustment controls: range sliders for approximate visual scrubbing (price, opacity, volume) and `−`/`+` steppers for exact integer increments (quantity, seats).
- Always pairs sliders with a live numeric readout or editable input for keyboard and screen-reader precision.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `thumb_dp` | dp | $18$–$28$ | `20` | Draggable slider thumb diameter (with $44\text{ dp}$ hit area) |
| `track_height_px` | px | $4$–$8$ | `6` | Slider rail thickness |
| `step_size` | number | $> 0$ | `1` | Discrete increment per arrow key or stepper click |

## Formula & Procedural Algorithm
Normalized thumb position $u \in [0, 1]$ maps value $v \in [v_{\min}, v_{\max}]$ linearly:
$$u = \frac{\text{clamp}(v, v_{\min}, v_{\max}) - v_{\min}}{v_{\max} - v_{\min}}, \quad x_{\text{thumb}} = u \cdot W_{\text{track}}$$

```text
function render_range_slider(val, v_min, v_max, step = 1):
  u = (clamp(val, v_min, v_max) - v_min) / (v_max - v_min)
  draw_track(h = 6, active_fill_ratio = u)
  draw_thumb(x_ratio = u, visual_d = 20, hit_d = 44, role = "slider")
  draw_tabular_readout(val)
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA APG — Slider & Spinbutton Patterns* (`aria-valuemin`, `aria-valuemax`, `aria-valuenow`).
- **ISO 9241-110**, *Ergonomics of Human-System Interaction*.
