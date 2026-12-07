# Logo Deep-Dive: Pictorial & Abstract Marks

`@references/03-detailed-style-definition/logos/symbolic-pictorial-abstract(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function validate_symbol_mark(contours, stroke_w, min_counter_gap):
  assert len(contours) <= 5
  assert min_counter_gap >= 1.5 * stroke_w
  assert legible_at(size_px = 16, mode = "1bit_monochrome")
```

## Grounded References & Standards
- **Paul Rand (1993)**, *Design, Form, and Chaos* (reduction to essential form).
- **W3C**, *SVG 2* (`viewBox` scalability).
