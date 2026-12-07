# Typography System: Neo-Grotesque System

`@references/03-detailed-style-definition/typography/neo-grotesque-system(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition
- **Measure**: Cap prose at $W \le 66\text{ ch}$ (Bringhurst ideal).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function style_neo_grotesque(n, f0 = 16, r = 1.250):
  size = round(f0 * (r ** n), 2)
  tracking = -0.025 if n >= 3 else (0.06 if n == -2 else 0.0)
  leading = 1.18 if n >= 3 else 1.60
  return { size_px: size, tracking_em: tracking, leading: leading, tabular_nums: true }
```

## Grounded References & Standards
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (66-character ideal measure).
- **Utopia.fyi**, `clamp()` fluid modular scale.
