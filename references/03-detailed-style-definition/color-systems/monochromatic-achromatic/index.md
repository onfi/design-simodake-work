# Color System: Monochromatic & Achromatic

`@references/03-detailed-style-definition/color-systems/monochromatic-achromatic(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition
- **Area Ratio**: $70\%$ `base`, $25\%$ `ink`/`surface`, $5\%$ `primary`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function build_monochrome_palette(h0, C_accent = 0.18):
  neutrals = [oklch(L, 0.008, h0) for L in [0.985, 0.955, 0.86, 0.45, 0.15]]
  accent = oklch(0.52, C_accent, h0)
  assert apca_contrast(neutrals[4], neutrals[0]) >= 75
  return { base: neutrals[0], surface: neutrals[1], border: neutrals[2], muted: neutrals[3], ink: neutrals[4], primary: accent }
```

## Grounded References & Standards
- **Björn Ottosson (2020)**, *Oklab / OKLCH* perceptual lightness uniformity.
- **Tonal Elevation Systems** tonal surface-container elevation.
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ body, $\ge 45$ large display).
