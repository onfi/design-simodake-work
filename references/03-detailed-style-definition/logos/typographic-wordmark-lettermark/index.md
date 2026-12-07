# Logo Deep-Dive: Wordmark & Lettermark

`@references/03-detailed-style-definition/logos/typographic-wordmark-lettermark(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function frame_wordmark(text_w, cap_h, is_lettermark):
  min_w = 24 if is_lettermark else 64
  assert text_w >= min_w
  u = 0.5 * cap_h
  return { box_w: text_w + 2 * u, box_h: cap_h + 2 * u, margin: u }
```

## Grounded References & Standards
- **Paul Rand (1993)**, *Design, Form, and Chaos*.
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (optical kerning & ligatures).
