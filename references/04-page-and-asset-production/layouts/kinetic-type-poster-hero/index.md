# Layout: Kinetic Type Poster Hero

`@references/04-page-and-asset-production/layouts/kinetic-type-poster-hero(scale_vw=11.5, tracking=-0.04em, line_height=0.88)`

## Intent & Definition
Typographic-first hero treating oversized display letterforms as structural architecture, using tight tracking, compressed leading, and scroll- or pointer-linked motion.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_vw` | viewport width % | $8.0\text{–}16.0$ | `11.5` | Fluid display font size relative to viewport width |
| `tracking` | em | $-0.06\text{–}-0.01$ | `-0.04em` | Optical letter-spacing compression for display scale |
| `line_height` | unitless | $0.82\text{–}1.00$ | `0.88` | Tight vertical leading for poster-like density |

## Formula & Procedural Algorithm
$$S_{\text{font}} = \text{clamp}(S_{\min}, \frac{\text{scale\_vw}}{100} \cdot W, S_{\max}), \quad \Delta x_{\text{scroll}} = k \cdot \frac{y_{\text{scroll}}}{H_{\text{vp}}}$$

```text
function compute_kinetic_type(W, H_vp, scroll_y, scale_vw, tracking, lh):
  font_px = clamp(48, (scale_vw / 100.0) * W, 220)
  shift_x = (scroll_y / H_vp) * (0.08 * W)
  return text_frame(size=font_px, tracking=tracking, leading=lh, offset_x=shift_x)
```

## Grounded References & Standards
- **Ellen Lupton (2010)**, *Thinking with Type* (Expressive & Poster Typography).
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
