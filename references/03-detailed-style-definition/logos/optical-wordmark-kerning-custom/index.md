# Logo: Optical Wordmark Kerning Custom

`@references/03-detailed-style-definition/logos/optical-wordmark-kerning-custom(tracking_em=-0.025, x_height_ratio=0.52)`

## Intent & Definition
- Bespoke typographic wordmark tuned through manual optical kerning, equalized negative-space volume between glyph pairs, and subtle terminal/ligature customization.
- Eliminates mechanical font-metric gaps (such as `AV`, `To`, `ry`) so the wordmark reads as a unified graphic object.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `tracking_em` | em | $-0.06$–$0.04$ | `-0.025` | Base letter-spacing prior to pair-wise optical tuning |
| `x_height_ratio` | ratio | $0.46$–$0.56$ | `0.52` | Lowercase x-height relative to cap height |

## Formula & Procedural Algorithm
Optical kerning equalizes the perceived inter-glyph area $A_{i,i+1}$ rather than horizontal bounding-box distance:
$$A_{i,i+1} = \int_{y_0}^{y_1} \big(x_{\text{left}, i+1}(y) - x_{\text{right}, i}(y)\big)\, dy \approx \bar{A}_{\text{target}}$$

```text
function tune_wordmark_kerning(glyphs, target_area):
  for i in 0..(len(glyphs) - 2):
    area = integrate_interglyph_void(glyphs[i], glyphs[i+1])
    delta_x = (target_area - area) / x_height(glyphs[i])
    shift_glyph(glyphs[i+1], dx = delta_x)
  return glyphs
```

## Grounded References & Standards
- **Robert Bringhurst**, *The Elements of Typographic Style* (optical spacing & display wordmarks).
- **David Kindersley**, *Optical Letter Spacing*.
