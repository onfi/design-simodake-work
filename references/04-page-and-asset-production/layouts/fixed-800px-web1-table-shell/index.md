# Layout: Fixed 800px Web 1.0 Table Shell

`@references/04-page-and-asset-production/layouts/fixed-800px-web1-table-shell(shell_w=780px, nav_w=160px, cell_pad=8px)`

## Intent & Definition
Early-web fixed-width ($760\text{–}800\text{px}$) nested-cell layout frame bounded by crisp 1px structural borders, bevel dividers, left navigation sidebar, top banner strip, and dense hyperlinked content panes centered in an empty viewport margin.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `shell_w` | length | $760\text{–}800\text{px}$ | `780px` | Total fixed width of the centered outer table shell |
| `nav_w` | length | $140\text{–}200\text{px}$ | `160px` | Fixed width of the left-hand navigation directory column |
| `cell_pad` | length | $4\text{–}12\text{px}$ | `8px` | Uniform internal cell padding inside structural compartments |

## Formula & Procedural Algorithm
On the normalized canvas $\Omega = [0, 1]^2$ with $(X, Y) = (uW_{\text{vp}}, vH_{\text{vp}})$, let $w_s = \min(1, W_{\text{shell}} / W_{\text{vp}})$, $x_0 = \max\bigl(0,\, \tfrac{1 - w_s}{2}\bigr)$, $h_b = 90 / H_{\text{vp}}$, $w_n = W_{\text{nav}} / W_{\text{vp}}$, $\tilde{b}_x = b / W_{\text{vp}}$, $\tilde{b}_y = b / H_{\text{vp}}$, and $w_m = w_s - w_n - 3\tilde{b}_x$. The table shell partitions into:
$$R_{\text{banner}} = [x_0,\, x_0 + w_s] \times [0, h_b] \subset \Omega, \quad R_{\text{nav}} = [x_0,\, x_0 + w_n] \times [h_b + \tilde{b}_y, 1] \subset \Omega$$
$$R_{\text{main}} = [x_0 + w_n + \tilde{b}_x,\, x_0 + w_n + \tilde{b}_x + w_m] \times [h_b + \tilde{b}_y, 1] \subset \Omega$$
with $\mu(R_{\text{banner}}) = w_s h_b$, $\mu(R_{\text{nav}}) = w_n(1 - h_b - \tilde{b}_y)$, and $\mu(R_{\text{main}}) = w_m(1 - h_b - \tilde{b}_y)$.

```text
function layout_web1_table_shell(W_vp, H_vp, shell_w, nav_w, cell_pad, border=1):
  ws = min(1.0, shell_w / W_vp)
  x0 = max(0.0, (1.0 - ws) / 2)
  hb = 90 / H_vp
  wn = nav_w / W_vp
  bx = border / W_vp
  by = border / H_vp
  wm = ws - wn - 3 * bx
  R_banner = omega_rect(x0, x0 + ws, 0, hb)
  R_nav = omega_rect(x0, x0 + wn, hb + by, 1.0)
  R_main = omega_rect(x0 + wn + bx, x0 + wn + bx + wm, hb + by, 1.0)
  return (inset(R_banner, cell_pad), inset(R_nav, cell_pad), inset(R_main, cell_pad))
```

## Grounded References & Standards
- **Early-Web Fixed-Viewport Tabular Shell**, 800×600 display-era centered container geometry with 1px structural cell rules.
- **W3C Box Model & Cell-Spacing Geometry**, deterministic fixed-pixel column partitioning.
