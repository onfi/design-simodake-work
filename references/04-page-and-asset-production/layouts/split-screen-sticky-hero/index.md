# Layout: Split-Screen Sticky Hero

`@references/04-page-and-asset-production/layouts/split-screen-sticky-hero(split_ratio=0.5, sticky_side=right, gap=0px)`

## Intent & Definition
Dual-column viewport-height composition pairing a fixed or sticky visual/interactive pane on one side with a scrollable narrative or conversion column on the other.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `split_ratio` | proportion | $0.40\text{–}0.60$ | `0.5` | Width fraction allocated to the primary column |
| `sticky_side` | enum | `left` | `right` | `right` | Side pinned to the viewport during scroll |
| `gap` | length | $0\text{–}32\text{px}$ | `0px` | Gutter between the two split panes |

## Formula & Procedural Algorithm
On the normalized viewport canvas $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH_{\text{vp}})$) with split ratio $r = \text{split\_ratio}$ and normalized gutter $g_u = g / W$, the two panes partition the active width:
$$R_{\text{left}} = [0,\; w_L] \times [0, 1], \quad R_{\text{right}} = [w_L + g_u,\; 1] \times [0, 1], \quad w_L = r(1 - g_u), \quad w_R = (1 - r)(1 - g_u)$$
with area measures $\mu(R_{\text{left}}) = w_L$, $\mu(R_{\text{right}}) = w_R$, and sticky vertical clamp $y_{\text{pin}} = \text{clamp}(y_{\text{scroll}}, 0, \max(0, H_{\text{content}} - H_{\text{vp}}))$.

```text
function layout_split_sticky(W, H_vp, r, g, scroll_y, content_h, sticky_side="right"):
  g_u = g / W
  w_L = r * (1.0 - g_u)
  w_R = (1.0 - r) * (1.0 - g_u)
  R_left  = rect(0.0, 0.0, w_L, 1.0)
  R_right = rect(w_L + g_u, 0.0, w_R, 1.0)
  y_pin = clamp(scroll_y, 0, max(0, content_h - H_vp))
  return (scale(R_left, W, H_vp), scale(R_right, W, H_vp), y_pin, sticky_side)
```

## Grounded References & Standards
- **Jan Tschichold**, *The Form of the Book* (Asymmetric & Dual-Page Tension).
- **CSS Positioned Layout Module Level 3**, Sticky Positioning Geometry.
