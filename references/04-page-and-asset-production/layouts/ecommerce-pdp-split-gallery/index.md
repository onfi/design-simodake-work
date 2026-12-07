# Layout: Ecommerce PDP Split Gallery

`@references/04-page-and-asset-production/layouts/ecommerce-pdp-split-gallery(gallery_ratio=0.58, thumb_size=72px, buybox_max_w=440px)`

## Intent & Definition
Product detail page pairing a multi-angle visual gallery on the left with a sticky purchase-decision buy-box (title, price, variant selectors, primary CTA) on the right.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `gallery_ratio` | proportion | $0.50\text{–}0.65$ | `0.58` | Width fraction allocated to product media |
| `thumb_size` | length | $56\text{–}88\text{px}$ | `72px` | Square dimension of gallery thumbnail selectors |
| `buybox_max_w` | length | $380\text{–}520\text{px}$ | `440px` | Maximum width of the sticky purchase column |

## Formula & Procedural Algorithm
$$W_{\text{gallery}} = r \cdot (W - g), \quad W_{\text{buybox}} = \min\left(W_{\max}, (1 - r)(W - g)\right)$$

```text
function layout_pdp_split(W, g, r, buybox_max_w, scroll_y):
  w_gal = r * (W - g)
  w_buy = min(buybox_max_w, (1 - r) * (W - g))
  y_buy = clamp(scroll_y, 0, max(0, gallery_h - buybox_h))
  return (rect(0, 0, w_gal, gallery_h), rect(w_gal + g, y_buy, w_buy, buybox_h))
```

## Grounded References & Standards
- **Baymard Institute**, *Product Page UX Benchmark* (Above-the-Fold Buy-Box).
- **W3C CSS Positioned Layout Level 3**, Sticky Buy-Box Containment.
