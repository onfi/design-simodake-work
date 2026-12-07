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
$$W_{\text{left}} = r \cdot (W - g), \quad W_{\text{right}} = (1 - r) \cdot (W - g), \quad y_{\text{sticky}} = \text{clamp}(y_{\text{scroll}}, 0, H_{\text{content}} - H_{\text{vp}})$$

```text
function layout_split_sticky(W, H_vp, r, g, scroll_y, content_h):
  w_left = r * (W - g)
  w_right = (1 - r) * (W - g)
  y_pin = clamp(scroll_y, 0, max(0, content_h - H_vp))
  return (rect(0, 0, w_left, content_h), rect(w_left + g, y_pin, w_right, H_vp))
```

## Grounded References & Standards
- **Jan Tschichold**, *The Form of the Book* (Asymmetric & Dual-Page Tension).
- **CSS Positioned Layout Module Level 3**, Sticky Positioning Geometry.
