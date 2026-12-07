# Typography: Fluid Viewport Clamp Type

`@references/03-detailed-style-definition/typography/fluid-viewport-clamp-type(vw_min=320, vw_max=1440, f_min=16, f_max=20)`

## Intent & Definition
Continuous linear interpolation of font size between a minimum mobile viewport and a maximum desktop viewport without discrete media-query jumps. Computes exact slope and y-intercept parameters so typography scales smoothly and respects user browser zoom preferences.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `vw_min` | pixels | $280 - 480$ | `320` | Minimum viewport width breakpoint |
| `vw_max` | pixels | $1024 - 1920$ | `1440` | Maximum viewport width breakpoint |
| `f_min` | pixels | $12 - 48$ | `16` | Minimum font size at `vw_min` |
| `f_max` | pixels | $16 - 160$ | `20` | Maximum font size at `vw_max` |

## Formula & Procedural Algorithm
Given $(W_{\min}, f_{\min})$ and $(W_{\max}, f_{\max})$, the linear slope $m$ (in `vw` units) and intercept $b$ (in `rem` units, assuming $1\text{ rem} = 16\text{ px}$) are:

$$m = \frac{f_{\max} - f_{\min}}{W_{\max} - W_{\min}} \cdot 100, \qquad b = \frac{f_{\min} - \frac{m}{100} \cdot W_{\min}}{16}$$

```text
function compute_fluid_clamp(f_min = 16, f_max = 20, vw_min = 320, vw_max = 1440):
  slope = (f_max - f_min) / (vw_max - vw_min)
  slope_vw = round(slope * 100, 4)
  intercept_rem = round((f_min - slope * vw_min) / 16, 4)
  return {
    min_rem: round(f_min / 16, 4),
    preferred: str(intercept_rem) + "rem + " + str(slope_vw) + "vw",
    max_rem: round(f_max / 16, 4)
  }
```

## Grounded References & Standards
- **Utopia.fyi**, *Fluid Responsive Type & Space Scale* (linear viewport interpolation).
- **W3C**, *CSS Values and Units Module Level 4* (`clamp()`).
