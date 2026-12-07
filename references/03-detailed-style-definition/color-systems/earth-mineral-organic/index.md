# Color System: Earth Mineral Organic

`@references/03-detailed-style-definition/color-systems/earth-mineral-organic(hue_range_deg=90, chroma_cap=0.12)`

## Intent & Definition
Anchors the palette in warm ochre, terracotta, olive, and umber hues ($h \in [25^\circ, 130^\circ]$) with restrained mineral chroma to evoke tactile clay, stone, and botanical materials.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `hue_range_deg` | degrees ($^\circ$) | $45\text{–}120$ | `90` | Span of warm earth hues |
| `chroma_cap` | OKLCH $C$ | $0.05\text{–}0.15$ | `0.12` | Maximum mineral pigment chroma |

## Formula & Procedural Algorithm
Hues are sampled within the warm-mineral arc $[30^\circ, 125^\circ]$ with bounded chroma $C \le C_{\text{cap}}$:
$$h_i \in [30^\circ, 125^\circ], \qquad C_i \le 0.12$$

```text
function build_earth_mineral_palette(C_cap = 0.12):
  limestone = oklch(0.95, 0.018, 85)
  clay = oklch(0.62, min(0.11, C_cap), 42)
  ochre = oklch(0.74, min(0.12, C_cap), 82)
  olive = oklch(0.48, min(0.08, C_cap), 122)
  umber = oklch(0.24, 0.025, 55)
  return { base: limestone, primary: clay, secondary: ochre, tertiary: olive, ink: umber }
```

## Grounded References & Standards
- **Munsell Color System**, *Natural Soil & Mineral Chroma Charts* (low-chroma earth value/chroma).
- **Björn Ottosson (2020)**, *Oklab / OKLCH* perceptual warmth uniformity.
- **W3C**, *WCAG 2.2* (SC 1.4.3 Contrast Minimum).
