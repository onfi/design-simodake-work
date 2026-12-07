# Color System: Analogous & Organic

`@references/03-detailed-style-definition/color-systems/analogous-organic(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition
- **CVD Guard**: Maintain $|\Delta L| \ge 0.15$ between adjacent analogous roles.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function build_analogous_palette(h0, spread_deg = 30):
  h_sec = (h0 - spread_deg) % 360
  h_ter = (h0 + spread_deg) % 360
  return {
    primary: oklch(0.54, 0.17, h0),
    secondary: oklch(0.58, 0.14, h_sec),
    tertiary: oklch(0.69, 0.15, h_ter)   // delta_L >= 0.15 for CVD distinction
  }
```

## Grounded References & Standards
- **Björn Ottosson (2020)**, *Oklab / OKLCH* hue-preserving gradient interpolation.
- **W3C**, *WCAG 2.2 SC 1.4.1 Use of Color* (non-hue lightness/icon redundancy).
