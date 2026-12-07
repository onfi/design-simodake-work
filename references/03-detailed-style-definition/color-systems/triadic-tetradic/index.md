# Color System: Triadic & Tetradic

`@references/03-detailed-style-definition/color-systems/triadic-tetradic(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition
- **Dominance Rule**: Keep $70\%$ neutral `surface` so multi-hue accents never compete.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function build_triadic_palette(h0, is_square = false):
  step = 90 if is_square else 120
  hues = [(h0 + i * step) % 360 for i in range(3 if not is_square else 4)]
  return { primary: oklch(0.52, 0.18, hues[0]), secondary: oklch(0.56, 0.13, hues[1]), tertiary: oklch(0.62, 0.14, hues[2]) }
```

## Grounded References & Standards
- **Harrower & Brewer (2003)**, *ColorBrewer.org* (perceptually distinct qualitative schemes).
- **Tonal Elevation Systems** multi-accent (`primary`, `secondary`, `tertiary`) role separation.
