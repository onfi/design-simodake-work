# Color System: Pastel Chalk Desaturated

`@references/03-detailed-style-definition/color-systems/pastel-chalk-desaturated(lightness_min=0.84, chroma_max=0.08)`

## Intent & Definition
Combines high perceptual lightness with low chroma to produce soft, chalky, low-glare surfaces suitable for calm editorial, wellness, and gentle instructional interfaces.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `lightness_min` | OKLCH $L$ | $0.80\text{–}0.94$ | `0.84` | Minimum lightness for pastel fills |
| `chroma_max` | OKLCH $C$ | $0.03\text{–}0.10$ | `0.08` | Maximum chroma to avoid neon saturation |

## Formula & Procedural Algorithm
Pastel fills occupy the upper-left low-chroma region of OKLCH, paired with deep charcoal ink ($L \le 0.22$) to preserve body-text legibility:
$$L_{\text{pastel}} \in [0.84, 0.94], \qquad C_{\text{pastel}} \le 0.08, \qquad L_{\text{ink}} \le 0.22$$

```text
function build_pastel_palette(hues = [350, 145, 220], C_max = 0.07):
  fills = [oklch(0.88, C_max, h) for h in hues]
  base = oklch(0.97, 0.01, hues[0])
  ink = oklch(0.20, 0.015, hues[0])
  return { base: base, fills: fills, ink: ink }
```

## Grounded References & Standards
- **Björn Ottosson (2020)**, *Oklab / OKLCH* high-lightness gamut mapping.
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ dark ink on pastel ground).
- **W3C**, *WCAG 2.2* (SC 1.4.3 Contrast Minimum).
