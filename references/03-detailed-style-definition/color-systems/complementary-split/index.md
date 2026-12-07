# Color System: Complementary & Split-Complementary

`@references/03-detailed-style-definition/color-systems/complementary-split(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition
- **Vibration Guard**: Enforce $|\Delta L| \ge 0.45$ whenever complementary hues touch.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function build_split_complementary(h0, C_pri = 0.19):
  return {
    primary: oklch(0.54, C_pri, h0),
    secondary: oklch(0.56, 0.13, (h0 + 150) % 360),
    tertiary: oklch(0.60, 0.14, (h0 + 210) % 360),
    surface: oklch(0.985, 0.006, h0)
  }
```

## Grounded References & Standards
- **Johannes Itten (1961)**, *The Art of Color* (complementary & simultaneous contrast).
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ text-on-button).
