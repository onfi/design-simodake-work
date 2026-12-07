# Typography System: Swiss Objective

`@references/03-detailed-style-definition/typography/swiss-objective(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition
- **Balance**: Apply `balance` line wrapping on display headlines ($n \ge 3$) to eliminate orphan words.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function style_swiss_type(n, f0 = 16, r = 1.333):
  size = round(f0 * (r ** n), 2)
  return {
    size_px: size,
    align: "left",
    leading: 1.10 if n >= 3 else 1.55,
    tracking_em: -0.035 if n >= 3 else 0.0
  }
```

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design* (Swiss typographic hierarchy).
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style*.
