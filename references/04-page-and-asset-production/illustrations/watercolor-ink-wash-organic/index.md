# Illustration: Watercolor & Ink Wash Organic

`@references/04-page-and-asset-production/illustrations/watercolor-ink-wash-organic(scale_factor=1.0, contrast_floor=75, edge_bleed=0.4)`

## Intent & Definition
Translucent, layered pigment washes with capillary edge darkening ("bloom") paired with loose, expressive ink contours. Ideal for wellness, culinary, cultural, and human-centered editorial narratives.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5\text{–}2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45\text{–}105$ | `75` | Minimum luminance contrast floor |
| `edge_bleed` | normalized | $0.1\text{–}0.8$ | `0.4` | Intensity of pigment pooling along wet wash boundaries |

## Formula & Procedural Algorithm
Pigment density $D(x, y)$ combines a low-frequency Perlin noise field $N(x, y)$ with a boundary-distance pooling term $P(d) = e^{-d / w_b} \cdot \text{edge\_bleed}$, composited using multiplicative blending $C_{\text{out}} = C_{\text{paper}} \cdot (1 - \alpha + \alpha C_{\text{wash}})$.

```text
function render_watercolor_wash(region, ink_contours, palette, edge_bleed):
  displaced = apply_turbulence_displacement(region, scale = 6.0)
  draw_wash(displaced, fill = palette.wash, opacity = 0.45, blend = "multiply")
  draw_edge_bloom(displaced, width = 2.0, opacity = edge_bleed * 0.6)
  for c in ink_contours:
    draw_path(c, stroke = palette.ink, width = 1.4, cap = "round")
```

## Grounded References & Standards
- **W3C**, *Compositing and Blending Level 1* (`mix-blend-mode: multiply`) & *Filter Effects* (`feTurbulence`, `feDisplacementMap`).
- **Curtis et al. (1997)**, *Computer-Generated Watercolor* (pigment granulation and edge darkening).
