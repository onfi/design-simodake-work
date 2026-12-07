# Layout: Bento Asymmetric Feature Grid

`@references/04-page-and-asset-production/layouts/bento-asymmetric-feature-grid(cols=12, gap=16px, min_card_span=4)`

## Intent & Definition
Modular multi-cell grid combining heterogeneous card spans (2x1, 1x2, 2x2) within a strict orthogonal track system to present varied feature hierarchies simultaneously.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cols` | integer | $6\text{–}12$ | `12` | Base orthogonal column count |
| `gap` | length | $12\text{–}24\text{px}$ | `16px` | Uniform gutter between grid cells |
| `min_card_span` | columns | $3\text{–}6$ | `4` | Minimum column span per feature card on desktop |

## Formula & Procedural Algorithm
On the normalized canvas $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$ and normalized gutter $\tilde{g} = g / W$, the unit column track is $\tilde{u} = \frac{1 - \tilde{g}(C - 1)}{C}$. Each heterogeneous cell with span $(s_c, s_r)$ at $(c, r)$ occupies:
$$R_{c,r} = [x_0, x_0 + w_s] \times [y_0, y_0 + h_s] \subset \Omega, \quad w_s = s_c \tilde{u} + (s_c - 1)\tilde{g}, \quad h_s = \frac{W}{H}\bigl(s_r \tilde{u} + (s_r - 1)\tilde{g}\bigr)$$
with $x_0 = c(\tilde{u} + \tilde{g})$, $y_0 = r \frac{W}{H}(\tilde{u} + \tilde{g})$, area measure $\mu(R_{c,r}) = w_s h_s$, and cell aspect ratio $\rho = \frac{w_s W}{h_s H}$.

```text
function place_bento_grid(W, H, C, g, spans):
  g_norm = g / W
  u_norm = (1 - g_norm * (C - 1)) / C
  cells = []
  for (col, row, cs, rs) in spans:
    x0 = col * (u_norm + g_norm)
    y0 = row * (W / H) * (u_norm + g_norm)
    ws = cs * u_norm + (cs - 1) * g_norm
    hs = (W / H) * (rs * u_norm + (rs - 1) * g_norm)
    cells.append(omega_rect(x0, x0 + ws, y0, y0 + hs))
  return cells
```

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
- **W3C CSS Grid Layout Module Level 2**, Implicit & Explicit Track Sizing.
