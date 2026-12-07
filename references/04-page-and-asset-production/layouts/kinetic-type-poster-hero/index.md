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
On the normalized unit canvas $\Omega = [0, 1]^2$ (mapped to physical dimensions via $(X, Y) = (uW, vH_{\text{vp}})$), define the full-bleed stage $R_{\text{stage}} = [0, 1] \times [0, 1] = \Omega$ ($\mu(R_{\text{stage}}) = 1$) and the kinetic display frame $R_{\text{type}} = [x_0, x_1] \times [y_0, y_1] \subset \Omega$ with area $\mu(R_{\text{type}}) = (x_1 - x_0)(y_1 - y_0)$. Under normalized scroll progress $s = \text{clamp}(y_{\text{scroll}} / H_{\text{vp}}, 0, 1)$, the frame undergoes horizontal translation $\mathbf{t}(s) = (k s, 0)$ with $\theta = 0^\circ$:
$$R'_{\text{type}}(s) = R_{\text{type}} + \mathbf{t}(s), \quad S_{\text{font}} = \text{clamp}\!\left(S_{\min},\; \frac{\text{scale\_vw}}{100} \cdot W,\; S_{\max}\right), \quad \Delta v = \text{line\_height} \cdot \frac{S_{\text{font}}}{H_{\text{vp}}}$$

```text
function compute_kinetic_type(W, H_vp, scroll_y, scale_vw, tracking, lh, k=0.08):
  font_px = clamp(48, (scale_vw / 100.0) * W, 220)
  s = clamp(scroll_y / H_vp, 0.0, 1.0)
  R_type = rect(0.05, 0.15, 0.90, 0.70)        # normalized in Omega = [0, 1]^2
  R_prime = translate(R_type, dx=k * s, dy=0)
  return text_frame(region=R_prime, px_rect=scale(R_prime, W, H_vp), size=font_px, tracking=tracking, leading=lh)
```

## Grounded References & Standards
- **Ellen Lupton (2010)**, *Thinking with Type* (Expressive & Poster Typography).
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
