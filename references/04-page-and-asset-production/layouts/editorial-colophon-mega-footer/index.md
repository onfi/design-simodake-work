# Layout: Editorial Colophon Mega-Footer

`@references/04-page-and-asset-production/layouts/editorial-colophon-mega-footer(cols=5, colophon_span=2, pad_y=80px)`

## Intent & Definition
Multi-column closing band combining an editorial colophon or brand statement across leading columns with structured navigation groups, legal metadata, and newsletter capture.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cols` | integer | $4\text{–}6$ | `5` | Total grid columns in the footer band |
| `colophon_span` | columns | $1\text{–}3$ | `2` | Column span reserved for the colophon statement |
| `pad_y` | length | $48\text{–}120\text{px}$ | `80px` | Top and bottom vertical padding |

## Formula & Procedural Algorithm
On the normalized canvas $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$, $\tilde{g} = g / W$, and $\tilde{p}_y = \text{pad\_y} / H$, the unit column is $\tilde{u} = \frac{1 - \tilde{g}(C - 1)}{C}$. The colophon block and $C - s$ navigation columns occupy:
$$R_{\text{colophon}} = [0, w_c] \times [\tilde{p}_y, 1 - \tilde{p}_y] \subset \Omega, \quad R_{\text{nav}, k} = [x_k, x_k + \tilde{u}] \times [\tilde{p}_y, 1 - \tilde{p}_y] \subset \Omega$$
where $w_c = s\tilde{u} + (s - 1)\tilde{g}$, $x_k = k(\tilde{u} + \tilde{g})$ for $k \in \{s, \dots, C-1\}$, $\mu(R_{\text{colophon}}) = w_c(1 - 2\tilde{p}_y)$, and $\mu(R_{\text{nav}, k}) = \tilde{u}(1 - 2\tilde{p}_y)$.

```text
function layout_colophon_footer(W, H, C, s, g, pad_y):
  g_norm = g / W
  py = pad_y / H
  u_norm = (1 - g_norm * (C - 1)) / C
  wc = s * u_norm + (s - 1) * g_norm
  R_colophon = omega_rect(0, wc, py, 1 - py)
  R_nav = [omega_rect(k * (u_norm + g_norm), k * (u_norm + g_norm) + u_norm, py, 1 - py) for k in range(s, C)]
  return (R_colophon, R_nav)
```

## Grounded References & Standards
- **Jan Tschichold**, *The Form of the Book* (Colophon & Closing Proportions).
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
