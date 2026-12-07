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
$$W_{\text{spread}} = 2 W_{\text{page}} + g, \quad A_{\text{photo}} = r_{\text{photo}} \cdot W_{\text{spread}} \cdot H, \quad \Delta x_{\text{bridge}} = W_{\text{page}} - x_{\text{anchor}}$$

```text
function layout_typophoto_spread(W_page, H, gutter_px, photo_share, rule_weight):
  W_spread = 2 * W_page + gutter_px
  photo_w = photo_share * W_spread
  photo_plate = rect(x=W_spread - photo_w, y=0, w=photo_w, h=0.78 * H)
  bridge_bar = rect(x=0.08 * W_page, y=0.14 * H, w=W_page + gutter_px + 0.25 * W_page, h=rule_weight)
  copy_col = rect(x=0.08 * W_page, y=0.24 * H, w=W_spread - photo_w - 0.12 * W_page, h=0.68 * H)
  return (photo_plate, bridge_bar, copy_col)
```

## Grounded References & Standards
- **Typophoto Editorial Synthesis**, integration of halftone/photographic plates and structural sans-serif typography across dual-page spreads.
- **ISO 216**, proportional spread geometry and binding-gutter clearance standards.
