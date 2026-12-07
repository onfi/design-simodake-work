# Layout: Case Study Hover Index List

`@references/04-page-and-asset-production/layouts/case-study-hover-index-list(row_h=72px, preview_w=360px, preview_aspect=4/3)`

## Intent & Definition
Dense tabular index of project titles, years, and disciplines where pointer hover or keyboard focus reveals a floating or pinned visual preview without vertical layout shift.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `row_h` | length | $56\text{–}96\text{px}$ | `72px` | Uniform row height for scannable index |
| `preview_w` | length | $280\text{–}480\text{px}$ | `360px` | Width of the hover-triggered preview frame |
| `preview_aspect` | ratio | $4/3\text{–}16/9$ | `4/3` | Aspect ratio of the preview image |

## Formula & Procedural Algorithm
On the normalized canvas $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$ and $\Delta y = H_{\text{row}} / H$, each index row $i$ and the floating preview frame occupy:
$$R_{\text{row}, i} = [0, 1] \times [i\,\Delta y,\, (i+1)\Delta y] \subset \Omega, \quad R_{\text{prev}} = [x_p, x_p + w_p] \times [y_p, y_p + h_p] \subset \Omega$$
where $w_p = W_{\text{preview}} / W$, $h_p = \frac{w_p W}{\text{preview\_aspect} \cdot H}$, $\mu(R_{\text{row}, i}) = \Delta y$, and $\mu(R_{\text{prev}}) = w_p h_p$ at aspect ratio $\text{preview\_aspect}$.

```text
function resolve_hover_index(W, H, pointer_x, pointer_y, row_h, prev_w, aspect):
  dy = row_h / H
  v_ptr = pointer_y / H
  u_ptr = pointer_x / W
  idx = floor(v_ptr / dy)
  wp = prev_w / W
  hp = (wp * W) / (aspect * H)
  x0 = u_ptr + 24 / W
  y0 = v_ptr - hp / 2
  return (idx, omega_rect(x0, x0 + wp, y0, y0 + hp))
```

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design* (Tabular Index).
- **W3C ARIA Authoring Practices**, Keyboard-Accessible Listbox & Preview.
