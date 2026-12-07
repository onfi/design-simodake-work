# Layout: Documentation Three-Column Layout

`@references/04-page-and-asset-production/layouts/documentation-three-column-layout(tree_w=260px, prose_max_w=740px, toc_w=220px)`

## Intent & Definition
Technical reference architecture pairing a hierarchical left navigation tree, a centered readable prose column, and a sticky right-hand on-page table of contents.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `tree_w` | length | $220\text{–}300\text{px}$ | `260px` | Width of the left documentation tree |
| `prose_max_w` | length | $640\text{–}820\text{px}$ | `740px` | Maximum width of the central content column |
| `toc_w` | length | $180\text{–}260\text{px}$ | `220px` | Width of the right on-page outline |

## Formula & Procedural Algorithm
On the normalized canvas $\Omega = [0, 1]^2$ with $(X, Y) = (uW_{\text{vp}}, vH)$ and normalized gutter $\tilde{g} = g / W_{\text{vp}}$, let $w_t = W_{\text{tree}} / W_{\text{vp}}$, $w_o = W_{\text{toc}} / W_{\text{vp}}$, and $w_p = \min\bigl(W_{\text{max}}/W_{\text{vp}},\, 1 - w_t - w_o - 2\tilde{g}\bigr)$. The three columns partition $\Omega$ horizontally:
$$R_{\text{tree}} = [0, w_t] \times [0, 1] \subset \Omega, \quad R_{\text{prose}} = [w_t + \tilde{g},\, w_t + \tilde{g} + w_p] \times [0, 1] \subset \Omega, \quad R_{\text{toc}} = [1 - w_o, 1] \times [0, 1] \subset \Omega$$
with area measures $\mu(R_{\text{tree}}) = w_t$, $\mu(R_{\text{prose}}) = w_p$, and $\mu(R_{\text{toc}}) = w_o$.

```text
function layout_docs_three_col(W_vp, tree_w, prose_max_w, toc_w, g):
  wt = tree_w / W_vp
  wo = toc_w / W_vp
  g_norm = g / W_vp
  wp = clamp(1 - wt - wo - 2 * g_norm, 320 / W_vp, prose_max_w / W_vp)
  R_tree = omega_rect(0, wt, 0, 1)
  R_prose = omega_rect(wt + g_norm, wt + g_norm + wp, 0, 1)
  R_toc = omega_rect(1 - wo, 1, 0, 1)
  return (R_tree, R_prose, R_toc)
```

## Grounded References & Standards
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style*.
- **Nielsen Norman Group**, Information Architecture & Scannable Documentation.
