# Layout: Centered Product Showcase Hero

`@references/04-page-and-asset-production/layouts/centered-product-showcase-hero(headline_max_w=680px, stage_aspect=16/10, elevate_y=48px)`

## Intent & Definition
Symmetrical single-axis hero stacking a concise value proposition, dual action triggers, and a framed product artifact or interactive stage centered along the vertical meridian.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `headline_max_w` | length | $520\text{–}760\text{px}$ | `680px` | Maximum width of centered headline block |
| `stage_aspect` | ratio | $4/3\text{–}16/9$ | `16/10` | Aspect ratio of the showcase stage frame |
| `elevate_y` | length | $24\text{–}64\text{px}$ | `48px` | Vertical breathing space between CTA and stage |

## Formula & Procedural Algorithm
On the normalized canvas $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$, the headline block and showcase stage are centered symmetrically around $u = \tfrac{1}{2}$:
$$R_{\text{head}} = \left[\frac{1 - w_h}{2},\, \frac{1 + w_h}{2}\right] \times [y_0, y_1] \subset \Omega, \quad R_{\text{stage}} = \left[\frac{1 - w_s}{2},\, \frac{1 + w_s}{2}\right] \times [y_s, y_s + h_s] \subset \Omega$$
where $w_h = \min(0.9,\, W_{\max}/W)$, $y_s = y_{\text{cta}} + \text{elevate\_y}/H$, $h_s = \frac{w_s W}{\text{stage\_aspect} \cdot H}$, and $\mu(R_{\text{stage}}) = w_s h_s$.

```text
function compose_centered_hero(W, H, headline_max_w, stage_w, aspect, elevate_y, y_cta):
  wh = min(0.9, headline_max_w / W)
  ws = stage_w / W
  hs = (ws * W) / (aspect * H)
  ys = y_cta / H + elevate_y / H
  head_box = omega_rect((1 - wh) / 2, (1 + wh) / 2, 0.08, y_cta / H)
  stage_box = omega_rect((1 - ws) / 2, (1 + ws) / 2, ys, ys + hs)
  return (head_box, stage_box)
```

## Grounded References & Standards
- **Rudolf Arnheim (1974)**, *Art and Visual Perception* (Axial Symmetry & Balance).
- **W3C Box Alignment Module Level 3**, Centering & Axis Distribution.
