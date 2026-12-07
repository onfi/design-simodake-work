# Typography System: Humanist Warm

`@references/03-detailed-style-definition/typography/humanist-warm(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition
- **Weight Floor**: Never drop body weight below `400` in dark mode or on low-contrast tints.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function style_humanist_warm(n, f0 = 16, r = 1.200):
  size = max(14, round(f0 * (r ** n), 2)) if n >= -1 else 12
  weight = 600 if n >= 1 else 400
  assert apca_contrast(text_color, bg_color) >= 75
  return { size_px: size, weight: weight, leading: 1.65, tracking_em: 0.005 }
```

## Grounded References & Standards
- **Andrew Somers / Myndex**, *APCA* (weight $\ge 400$ & x-height impact on spatial frequency acuity).
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style*.
