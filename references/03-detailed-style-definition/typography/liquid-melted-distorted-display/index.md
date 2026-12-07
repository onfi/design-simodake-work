# Typography: Liquid Melted Distorted Display

`@references/03-detailed-style-definition/typography/liquid-melted-distorted-display(warp_amplitude_em=0.22, drip_frequency=3.5, viscosity=0.70)`

## Intent & Definition
Fluid, viscous display typography where glyph outlines undergo continuous wave warping and gravity-biased downward elongation. Balances surreal, psychedelic, or molten visual character against a minimum stem-thickness floor so letterforms remain recognizable at display scales.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `warp_amplitude_em` | em | $0.05 - 0.45$ | `0.22` | Peak sinusoidal contour displacement relative to font size |
| `drip_frequency` | cycles / em | $1.5 - 8.0$ | `3.5` | Spatial frequency of vertical melt waves across the glyph width |
| `viscosity` | normalized | $0.20 - 0.95$ | `0.70` | Gravity weighting toward lower glyph coordinates (dripping) |

## Formula & Procedural Algorithm
For contour vertex $(x, y)$ normalized to glyph bounding box ($x_{\text{norm}} \in [0,1]$, $y_{\text{norm}} \in [0,1]$ where $1$ is bottom):

$$\Delta y(x, y) = f_0 \cdot A_{\text{em}} \cdot \Big(\sin(2\pi \nu x_{\text{norm}}) + \eta \cdot y_{\text{norm}}^2 \cdot \max(0, \cos(2\pi \nu x_{\text{norm}}))\Big)$$

```text
function deform_liquid_contours(points, f0 = 96, warp_amplitude_em = 0.22, drip_frequency = 3.5, viscosity = 0.70):
  deformed = []
  amp_px = f0 * warp_amplitude_em
  for pt in points:
    wave = sin(2.0 * PI * drip_frequency * pt.x_norm)
    drip = viscosity * (pt.y_norm ** 2) * max(0.0, cos(2.0 * PI * drip_frequency * pt.x_norm))
    dy = amp_px * (wave + drip)
    dx = amp_px * 0.25 * cos(2.0 * PI * drip_frequency * pt.y_norm)
    deformed.append({ x: round(pt.x + dx, 2), y: round(pt.y + dy, 2) })
  return deformed
```

## Grounded References & Standards
- **Computational Geometry & Continuous Contour Deformation** (harmonic displacement fields and gravity-weighted vertex warping).
- **W3C**, *SVG Filter Effects* (`feDisplacementMap` turbulence and organic outline warping).
