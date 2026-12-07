# Typography: Gothic Condensed Editorial Headline

`@references/03-detailed-style-definition/typography/gothic-condensed-editorial-headline(width_axis=65, tracking_em=-0.030, x_height_ratio=0.74)`

## Intent & Definition
High-density, narrow-width grotesque headline typography engineered to pack authoritative editorial statements into tight multi-column grids and mastheads. Pairs compressed character width (`wdth`) and tall x-height with negative tracking and tight leading to form a cohesive vertical ink wall.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `width_axis` | variable `wdth` | $50 - 78$ | `65` | Condensed horizontal width axis value |
| `tracking_em` | em | $-0.050 - -0.010$ | `-0.030` | Negative letter-spacing to lock narrow vertical stems together |
| `x_height_ratio` | $h_x / H$ | $0.68 - 0.80$ | `0.74` | Lowercase x-height relative to cap height for vertical density |

## Formula & Procedural Algorithm
Given headline size $f_h$, width axis $w \in [50, 78]$, and x-height ratio $\rho_x$:

$$L_{\text{headline}} = \text{clamp}\!\big(0.96 - 0.003 \cdot (78 - w),\ 0.86,\ 0.96\big), \qquad \tau_{\text{em}} = -0.045 + 0.015 \cdot \frac{w - 50}{28}$$

```text
function configure_gothic_condensed_headline(f_headline = 72, width_axis = 65, x_height_ratio = 0.74):
  w = clamp(width_axis, 50, 78)
  leading = clamp(round(0.96 - 0.003 * (78 - w), 2), 0.86, 0.96)
  tracking = round(-0.045 + 0.015 * ((w - 50.0) / 28.0), 3)
  return { size_px: f_headline, wdth: w, wght: 700, leading: leading, tracking_em: tracking, x_height_ratio: x_height_ratio }
```

## Grounded References & Standards
- **ISO/IEC 14496-22 (OpenType)**, `wdth` (Width) and `wght` (Weight) variable font axes.
- **Editorial Column & Masthead Grid Conventions** (vertical ink density and compressed headline economy).
