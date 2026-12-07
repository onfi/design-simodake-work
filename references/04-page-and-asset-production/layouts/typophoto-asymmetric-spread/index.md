# Layout: Typophoto Asymmetric Spread

`@references/04-page-and-asset-production/layouts/typophoto-asymmetric-spread(gutter_px=40px, photo_share=0.55, rule_weight=6px)`

## Intent & Definition
Dual-page editorial spread fusing high-contrast photographic plates with bold typographic rules, reversed-out bars, and asymmetric column jumps across the central gutter to create unified optical-textual communication.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `gutter_px` | length | $24\text{–}64\text{px}$ | `40px` | Central binding gutter separating left and right spread pages |
| `photo_share` | ratio | $0.35\text{–}0.70$ | `0.55` | Fraction of total spread area allocated to photographic plates |
| `rule_weight` | length | $2\text{–}12\text{px}$ | `6px` | Stroke thickness of structural typographic bars and dividers |

## Formula & Procedural Algorithm
On the normalized spread canvas $\Omega = [0, 1]^2$ (mapped to physical spread $W_{\text{spread}} = 2 W_{\text{page}} + g$ via $(X, Y) = (u W_{\text{spread}}, v H)$), let $p = W_{\text{page}} / W_{\text{spread}}$, gutter $g_u = g / W_{\text{spread}}$, and rule thickness $t_v = \text{rule\_weight} / H$. The photographic plate, gutter-bridging rule, and asymmetric copy column occupy:
$$R_{\text{photo}} = [1 - r_{\text{photo}},\; 1] \times [0, 0.78], \quad R_{\text{bar}} = [0.08 p,\; 1.25 p + g_u] \times [0.14,\; 0.14 + t_v]$$
$$R_{\text{copy}} = [0.08 p,\; 1 - r_{\text{photo}} - 0.04 p] \times [0.24, 0.92]$$
with area measures $\mu(R_{\text{photo}}) = 0.78\, r_{\text{photo}}$, $\mu(R_{\text{bar}}) = (1.17 p + g_u) t_v$, and $\mu(R_{\text{copy}}) = 0.68(1 - r_{\text{photo}} - 0.12 p)$.

```text
function layout_typophoto_spread(W_page, H, gutter_px, photo_share, rule_weight):
  W_spread = 2.0 * W_page + gutter_px
  p = W_page / W_spread
  g_u = gutter_px / W_spread
  t_v = rule_weight / H
  R_photo = rect(1.0 - photo_share, 0.0, photo_share, 0.78)
  R_bar   = rect(0.08 * p, 0.14, 1.17 * p + g_u, t_v)
  R_copy  = rect(0.08 * p, 0.24, 1.0 - photo_share - 0.12 * p, 0.68)
  return (scale(R_photo, W_spread, H), scale(R_bar, W_spread, H), scale(R_copy, W_spread, H))
```

## Grounded References & Standards
- **Typophoto Editorial Synthesis**, integration of halftone/photographic plates and structural sans-serif typography across dual-page spreads.
- **ISO 216**, proportional spread geometry and binding-gutter clearance standards.
