# Typography: Condensed & Compressed Headline

`@references/03-detailed-style-definition/typography/condensed-compressed-headline(width_pct=62, tracking_em=-0.015, uppercase=true)`

## Intent & Definition
High-impact, narrow-width display typography engineered to pack maximum verbal density into constrained horizontal measures. Ideal for tabloid-style mastheads, sports/broadcast tickers, and vertical-first mobile hero banners.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `width_pct` | % (`wdth` axis) | $50 - 75$ | `62` | Horizontal glyph compression percentage |
| `tracking_em` | em | $-0.030 - 0.010$ | `-0.015` | Letter-spacing calibrated for narrow counters |
| `uppercase` | boolean | `true` / `false` | `true` | All-caps transformation to eliminate descender collisions |

## Formula & Procedural Algorithm
Given available container width $W_c$, character count $C$, and base aspect ratio $\alpha_0 \approx 0.52$:

$$w_{\text{pct}} = \text{clamp}\!\left(\frac{W_c}{C \cdot f \cdot \alpha_0} \cdot 100,\ 50,\ 75\right)$$

```text
function fit_condensed_headline(container_px, char_count, font_px = 64, alpha0 = 0.52):
  raw_pct = (container_px / (max(1, char_count) * font_px * alpha0)) * 100
  wdth = clamp(round(raw_pct, 1), 50, 75)
  leading = 0.92 if wdth <= 65 else 1.00
  return { wdth_axis: wdth, leading: leading, tracking_em: -0.015, uppercase: true }
```

## Grounded References & Standards
- **OpenType Specification**, Registered Variation Axis `wdth` (Width).
- **Ellen Lupton (2010)**, *Thinking with Type* (condensed display proportions and all-caps leading).
