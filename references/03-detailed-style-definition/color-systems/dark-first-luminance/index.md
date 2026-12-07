# Color System: Dark-First Luminance

`@references/03-detailed-style-definition/color-systems/dark-first-luminance(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition
- **Halation Floor**: Never drop `surface` below $L = 0.11$.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function build_dark_tokens(h0, C_light, z_tiers = 4):
  surfaces = [oklch(0.13 + z * 0.035, 0.015, h0) for z in range(z_tiers)]
  primary_dark = oklch(0.72, C_light * 0.85, h0)   // 15% chroma attenuation
  assert apca_contrast(oklch(0.95, 0.005, h0), surfaces[0]) >= 75
  return { surfaces, primary: primary_dark }
```

## Grounded References & Standards
- **Andrew Somers / Myndex**, *APCA* polarity-aware lightness contrast ($L^c$).
- **Tonal Elevation Systems** dark-theme tonal elevation & chroma attenuation.
