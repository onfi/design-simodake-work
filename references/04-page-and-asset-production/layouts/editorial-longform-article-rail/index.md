# Layout: Editorial Longform Article Rail

`@references/04-page-and-asset-production/layouts/editorial-longform-article-rail(measure_ch=66, rail_w=240px, rail_gap=48px)`

## Intent & Definition
Reading-optimized single-column prose measure flanked by a narrow marginalia rail for footnotes, table-of-contents anchors, or pull-quotes without breaking reading flow.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `measure_ch` | characters | $55\text{–}75$ | `66` | Optimal character count per prose line |
| `rail_w` | length | $180\text{–}280\text{px}$ | `240px` | Width of the secondary marginalia rail |
| `rail_gap` | length | $32\text{–}64\text{px}$ | `48px` | Separation between prose column and rail |

## Formula & Procedural Algorithm
On the normalized canvas $\Omega = [0, 1]^2$ with $(X, Y) = (uW_{\text{vp}}, vH)$, let $w_p = W_{\text{prose}}(66\text{ch}) / W_{\text{vp}}$, $w_r = W_{\text{rail}} / W_{\text{vp}}$, $\tilde{g} = g_{\text{rail}} / W_{\text{vp}}$, and $x_p = \max\bigl(24 / W_{\text{vp}},\, \tfrac{1 - (w_p + \tilde{g} + w_r)}{2}\bigr)$. The prose and marginalia rail regions are:
$$R_{\text{prose}} = [x_p,\, x_p + w_p] \times [0, 1] \subset \Omega, \quad R_{\text{rail}} = [x_p + w_p + \tilde{g},\, x_p + w_p + \tilde{g} + w_r] \times [0, 1] \subset \Omega$$
with area measures $\mu(R_{\text{prose}}) = w_p$, $\mu(R_{\text{rail}}) = w_r$, and prose-to-rail ratio $w_p / w_r$.

```text
function layout_longform_rail(W_vp, prose_px, rail_w, rail_gap):
  wp = prose_px / W_vp
  wr = rail_w / W_vp
  g_norm = rail_gap / W_vp
  xp = max(24 / W_vp, (1 - (wp + g_norm + wr)) / 2)
  R_prose = omega_rect(xp, xp + wp, 0, 1)
  R_rail = omega_rect(xp + wp + g_norm, xp + wp + g_norm + wr, 0, 1)
  return (R_prose, R_rail)
```

## Grounded References & Standards
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (45–75ch Measure).
- **Jan Tschichold**, *The Form of the Book* (Marginalia & Reading Proportions).
