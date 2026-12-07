# Typography: Variable Font Axis Choreography

`@references/03-detailed-style-definition/typography/variable-font-axis-choreography(wght_range=[300,800], wdth_range=[75,115], opsz_auto=true)`

## Intent & Definition
Continuous, multi-axis typographic interpolation across weight (`wght`), width (`wdth`), optical size (`opsz`), and slant (`slnt`). Synchronizes font variation axes with viewport width, scroll progress, or pointer proximity while preserving legibility and preventing layout shift.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `wght_range` | `[min, max]` | $100 - 900$ | `[300, 800]` | Weight axis interpolation bounds |
| `wdth_range` | `[min, max]` | $50 - 150$ | `[75, 115]` | Width axis interpolation bounds |
| `opsz_auto` | boolean | `true` / `false` | `true` | Automatically lock `opsz` to computed font size |

## Formula & Procedural Algorithm
For normalized driver $t \in [0, 1]$ and axis bounds $[a_{\min}, a_{\max}]$:

$$a(t) = a_{\min} + t \cdot (a_{\max} - a_{\min}), \qquad \text{opsz} = \text{clamp}(f_{\text{px}},\ 8,\ 144)$$

```text
function choreograph_axes(t, font_px, wght_bounds = [300, 800], wdth_bounds = [75, 115]):
  t_clamped = clamp(t, 0.0, 1.0)
  wght = round(wght_bounds[0] + t_clamped * (wght_bounds[1] - wght_bounds[0]))
  wdth = round(wdth_bounds[0] + t_clamped * (wdth_bounds[1] - wdth_bounds[0]), 1)
  opsz = clamp(font_px, 8, 144)
  return { wght: wght, wdth: wdth, opsz: opsz }
```

## Grounded References & Standards
- **W3C**, *CSS Fonts Module Level 4* (`font-variation-settings`, `font-optical-sizing`).
- **OpenType Specification**, *Variable Fonts Axis Registry* (`wght`, `wdth`, `opsz`, `slnt`).
