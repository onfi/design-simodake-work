# Typography: Stepped & Tilted Baseline Type

`@references/03-detailed-style-definition/typography/stepped-and-tilted-baseline-type(step_offset_em=0.35, tilt_deg=-6.0, cadence_words=2)`

## Intent & Definition
Rhythmic, diagonal typographic cadence that replaces horizontal baselines with stepped staircase offsets and a global angular tilt. Creates forward momentum, kinetic tension, and editorial dynamism for campaign headlines, posters, and section dividers without sacrificing sequential reading order.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `step_offset_em` | em | $0.15 - 0.75$ | `0.35` | Vertical drop per staircase step in em units |
| `tilt_deg` | degrees | $-18.0 - 18.0$ | `-6.0` | Global baseline inclination angle |
| `cadence_words` | words | $1 - 4$ | `2` | Number of words grouped before advancing one step |

## Formula & Procedural Algorithm
Given word index $k$, cadence $m$, step offset $\Delta y_{\text{em}}$, and tilt angle $\phi$:

$$s_k = \left\lfloor \frac{k}{m} \right\rfloor, \qquad y_k = y_0 + s_k \cdot (\Delta y_{\text{em}} \cdot f_0), \qquad \begin{bmatrix} x'_k \\ y'_k \end{bmatrix} = \begin{bmatrix} \cos\phi & -\sin\phi \\ \sin\phi & \cos\phi \end{bmatrix} \begin{bmatrix} x_k \\ y_k \end{bmatrix}$$

```text
function layout_stepped_tilted_baseline(words, f0 = 48, step_offset_em = 0.35, tilt_deg = -6.0, cadence_words = 2):
  phi = deg_to_rad(tilt_deg)
  items = []
  cursor_x = 0.0
  for k, word in enumerate(words):
    step_idx = floor(k / max(1, cadence_words))
    y_local = step_idx * step_offset_em * f0
    x_rot = cursor_x * cos(phi) - y_local * sin(phi)
    y_rot = cursor_x * sin(phi) + y_local * cos(phi)
    items.append({ word: word, x_px: round(x_rot, 1), y_px: round(y_rot, 1), tilt_deg: tilt_deg })
    cursor_x += estimate_word_width(word, f0) + 0.32 * f0
  return items
```

## Grounded References & Standards
- **Dynamic Baseline & Diagonal Grid Systems** (staircase rhythm and angular reading vectors).
- **W3C**, *CSS Transforms Module Level 1* (2D affine rotation and origin alignment).
