# Component: Progress Bar and Spinner

`@references/03-detailed-style-definition/components/progress-bar-and-spinner(track_height_px=8, spinner_px=20, determinate=true)`

## Intent & Definition
- Visual feedback indicators for task completion: **Determinate Progress Bars** when percentage/steps are known, and **Indeterminate Spinners** for short ($< 10\text{ s}$) unknown-duration waits.
- Exposes `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` (or `aria-busy="true"`).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `track_height_px` | px | $4$–$12$ | `8` | Linear progress bar thickness |
| `spinner_px` | px | $16$–$40$ | `20` | Circular spinner diameter |
| `determinate` | boolean | `true`, `false` | `true` | Known percentage vs. indeterminate loop |

## Formula & Procedural Algorithm
Fill ratio $u \in [0, 1]$ maps current progress $v$ cleanly across track width $W_{\text{track}}$:
$$u = \frac{\text{clamp}(v, v_{\min}, v_{\max}) - v_{\min}}{v_{\max} - v_{\min}}, \quad W_{\text{fill}} = u \cdot W_{\text{track}}$$

```text
function render_progress(value, v_min = 0, v_max = 100, determinate = true):
  if determinate:
    u = (clamp(value, v_min, v_max) - v_min) / (v_max - v_min)
    draw_progress_bar(fill_ratio = u, role = "progressbar", aria_valuenow = value)
  else:
    draw_spinner(size = 20, reduced_motion_pulse = true)
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA APG — `progressbar` Role* & *HTML `<progress>` Element*.
- **Jakob Nielsen (1993)**, *Response Times: The 3 Important Limits* ($1\text{ s}$ / $10\text{ s}$ feedback).
