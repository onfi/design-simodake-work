# Logo Deep-Dive: Combination Mark & Emblem

`@references/03-detailed-style-definition/logos/composite-combination-emblem(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function layout_combination_mark(symbol_size, cap_h, word_w, mode = "horizontal"):
  if mode == "horizontal":
    gap = 0.5 * cap_h
    return { total_w: symbol_size + gap + word_w, symbol_y: (cap_h - symbol_size) / 2 }
  gap = 0.4 * cap_h
  return { total_h: symbol_size + gap + cap_h, align: "center" }
```

## Grounded References & Standards
- **Paul Rand (1993)**, *Design, Form, and Chaos*.
- **ISO 12647-2**, print minimum line-weight & ink-spread tolerance.
