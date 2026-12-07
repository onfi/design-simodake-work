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
On the normalized canvas $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$ and $\tilde{g} = g / W$, let $w_{\text{gal}} = r(1 - \tilde{g})$ and $w_{\text{buy}} = \min\bigl(W_{\max}/W,\, (1 - r)(1 - \tilde{g})\bigr)$. The split gallery and sticky buy-box occupy:
$$R_{\text{gal}} = [0, w_{\text{gal}}] \times [0, 1] \subset \Omega, \quad R_{\text{buy}} = [w_{\text{gal}} + \tilde{g},\, w_{\text{gal}} + \tilde{g} + w_{\text{buy}}] \times [y_b, y_b + h_b] \subset \Omega$$
where $y_b = \operatorname{clamp}(y_{\text{scroll}} / H,\, 0,\, 1 - h_b)$, $\mu(R_{\text{gal}}) = w_{\text{gal}}$, and $\mu(R_{\text{buy}}) = w_{\text{buy}} h_b$.

```text
function layout_pdp_split(W, H, g, r, buybox_max_w, buybox_h, scroll_y):
  g_norm = g / W
  w_gal = r * (1 - g_norm)
  w_buy = min(buybox_max_w / W, (1 - r) * (1 - g_norm))
  hb = buybox_h / H
  yb = clamp(scroll_y / H, 0, max(0, 1 - hb))
  R_gal = omega_rect(0, w_gal, 0, 1)
  R_buy = omega_rect(w_gal + g_norm, w_gal + g_norm + w_buy, yb, yb + hb)
  return (R_gal, R_buy)
```

## Grounded References & Standards
- **Baymard Institute**, *Product Page UX Benchmark* (Above-the-Fold Buy-Box).
- **W3C CSS Positioned Layout Level 3**, Sticky Buy-Box Containment.
