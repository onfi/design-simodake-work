# Layout: SaaS App Shell Three-Pane

`@references/04-page-and-asset-production/layouts/saas-app-shell-three-pane(nav_w=240px, inspector_w=320px, header_h=56px)`

## Intent & Definition
Persistent application workspace dividing the viewport into a fixed navigation rail, a fluid primary canvas, and a collapsible contextual inspector pane.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `nav_w` | length | $200\text{–}280\text{px}$ | `240px` | Width of the left navigation sidebar |
| `inspector_w` | length | $260\text{–}380\text{px}$ | `320px` | Width of the right contextual inspector |
| `header_h` | length | $48\text{–}64\text{px}$ | `56px` | Height of the top utility bar |

## Formula & Procedural Algorithm
On the normalized unit canvas $\Omega = [0, 1]^2$ (mapped to viewport pixels via $(X, Y) = (u W_{\text{vp}}, v H_{\text{vp}})$), let $h_0 = H_{\text{header}} / H_{\text{vp}}$, $w_{\text{nav}} = W_{\text{nav}} / W_{\text{vp}}$, $w_{\text{insp}} = W_{\text{inspector}} / W_{\text{vp}}$ (or $0$ when collapsed), and $w_{\text{canvas}} = 1 - w_{\text{nav}} - w_{\text{insp}}$. The viewport forms an exact partition $\Omega = R_{\text{header}} \sqcup R_{\text{nav}} \sqcup R_{\text{canvas}} \sqcup R_{\text{inspector}}$:
$$R_{\text{header}} = [0, 1] \times [0, h_0], \quad R_{\text{nav}} = [0, w_{\text{nav}}] \times [h_0, 1], \quad R_{\text{canvas}} = [w_{\text{nav}}, w_{\text{nav}} + w_{\text{canvas}}] \times [h_0, 1], \quad R_{\text{inspector}} = [w_{\text{nav}} + w_{\text{canvas}}, 1] \times [h_0, 1]$$
with area measures $\mu(R_{\text{header}}) = h_0$, $\mu(R_{\text{nav}}) = w_{\text{nav}}(1 - h_0)$, $\mu(R_{\text{canvas}}) = w_{\text{canvas}}(1 - h_0)$, $\mu(R_{\text{inspector}}) = w_{\text{insp}}(1 - h_0)$, and $\sum_i \mu(R_i) = 1$.

```text
function layout_three_pane_shell(W_vp, H_vp, nav_w, insp_w, head_h, insp_open):
  h_0 = head_h / H_vp
  w_nav = nav_w / W_vp
  w_insp = (insp_w / W_vp) if insp_open else 0.0
  w_canvas = max(320.0 / W_vp, 1.0 - w_nav - w_insp)
  R_head = rect(0.0, 0.0, 1.0, h_0)
  R_nav  = rect(0.0, h_0, w_nav, 1.0 - h_0)
  R_canv = rect(w_nav, h_0, w_canvas, 1.0 - h_0)
  R_insp = rect(w_nav + w_canvas, h_0, w_insp, 1.0 - h_0)
  return (scale(R_head, W_vp, H_vp), scale(R_nav, W_vp, H_vp), scale(R_canv, W_vp, H_vp), scale(R_insp, W_vp, H_vp))
```

## Grounded References & Standards
- **Matthew Levine**, *Holy Grail Layout* (Three-Pane Application Shell).
- **W3C ARIA Landmarks**, Navigation, Main, and Complementary Regions.
