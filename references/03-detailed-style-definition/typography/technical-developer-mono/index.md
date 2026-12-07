# Typography System: Technical & Developer Mono

`@references/03-detailed-style-definition/typography/technical-developer-mono(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition
- **x-Height Parity**: Scale inline monospace to $0.92\times$ surrounding sans body.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function style_technical_mono(is_code, f0 = 16, r = 1.200, n = 0):
  size = round(f0 * (r ** n), 2)
  if is_code:
    return { family: "Monospace", size_px: round(size * 0.92, 2), tabular_nums: true, slashed_zero: true }
  return { family: "Geometric_Sans", size_px: size, leading: 1.60 }
```

## Grounded References & Standards
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (tabular figures & inline scale parity).
- **W3C**, *WCAG 2.2* readable line-height ($\ge 1.5\times$ font size).
