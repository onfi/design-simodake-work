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
On the normalized unit canvas $\Omega = [0, 1]^2$ (mapped to viewport pixels via $(X, Y) = (u W_{\text{vp}}, v H_{\text{vp}})$), let $h_0 = H_{\text{header}} / H_{\text{vp}}$, $w_{\text{nav}} = W_{\text{nav}} / W_{\text{vp}}$, $w_{\text{insp}} = W_{\text{inspector}} / W_{\text{vp}}$ (or $0$ when collapsed), and $w_{\text{canvas}} = 1 - w_{\text{nav}} - w_{\text{insp}}$. Apply the 3-stage pipeline:
1. **Stage 1 — Canvas Partition (`@references/00-aesthetics/canvas-partition-hierarchy`)**: Orthogonal cuts $\Gamma_{\text{ortho}} = \{v = h_0,\; u = w_{\text{nav}},\; u = w_{\text{nav}} + w_{\text{canvas}}\}$ slice $\Omega$ boundary-to-boundary into dominant workspace $F_{\text{main}} = R_{\text{canvas}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$) and $k = 3 \in [2, 5]$ chrome faces $\{F_1, F_2, F_3\}$:
   $$R_{\text{header}} = [0, 1] \times [0, h_0], \quad R_{\text{nav}} = [0, w_{\text{nav}}] \times [h_0, 1], \quad F_{\text{main}} = [w_{\text{nav}}, w_{\text{nav}} + w_{\text{canvas}}] \times [h_0, 1], \quad R_{\text{inspector}} = [w_{\text{nav}} + w_{\text{canvas}}, 1] \times [h_0, 1]$$
   Web scroll-overlap ($25\%$) seam continuity holds: $\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$ along the vertical rail cuts $u = w_{\text{nav}}$ and $u = w_{\text{nav}} + w_{\text{canvas}}$.
2. **Stage 2 — Face Capacity (`@references/00-aesthetics/face-capacity-and-content-packing`)**: For each pane $F_i \in \{F_{\text{main}}, R_{\text{header}}, R_{\text{nav}}, R_{\text{inspector}}\}$, `compute_face_capacity(F_i, W_vp, H_vp)` bounds character/line budgets and enforces `"Compact-Label+CTA"` / `"Micro-Badge"` limits in narrow rails.
3. **Stage 3 — $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$ Coupling (`@references/00-aesthetics/geometry-typography-coupling`)**: Pane hairline dividers belong to $\mathcal{G}$, media/canvas previews clip to $F_{\text{main}}$ in $\mathcal{P}$, and unboxed navigation/workspace typography $T_j \in \mathcal{T}$ ($\operatorname{fill} = \emptyset$, $\operatorname{border} = \emptyset$) uses `mode=horizontal` ($0^\circ$) with APCA $|L^c| \ge 75$.

```text
function layout_three_pane_shell(W_vp, H_vp, nav_w, insp_w, head_h, insp_open, prev_exit_cuts=[]):
  h_0 = head_h / H_vp
  w_nav = nav_w / W_vp
  w_insp = (insp_w / W_vp) if insp_open else 0.0
  w_canvas = max(320.0 / W_vp, 1.0 - w_nav - w_insp)
  part = slice_canvas_like_cake(W_vp, H_vp, cut_generator=ortho_cuts, main_share=clamp(w_canvas * (1.0 - h_0), 0.45, 0.72), k=3, prev_exit_cuts=prev_exit_cuts)
  R_head = rect(0.0, 0.0, 1.0, h_0)
  R_nav  = rect(0.0, h_0, w_nav, 1.0 - h_0)
  R_canv = rect(w_nav, h_0, w_canvas, 1.0 - h_0)
  R_insp = rect(w_nav + w_canvas, h_0, w_insp, 1.0 - h_0)
  caps = { f: compute_face_capacity(f, W_vp, H_vp) for f in [R_head, R_nav, R_canv, R_insp] if f.w > 0 }
  T_main = couple_naked_typography(R_canv, workspace_text, mode="horizontal", d0=0.018, tau_deg=0.0)
  return { part: part, panes: (scale(R_head, W_vp, H_vp), scale(R_nav, W_vp, H_vp), scale(R_canv, W_vp, H_vp), scale(R_insp, W_vp, H_vp)), capacities: caps, T: T_main }
```

## Grounded References & Standards
- **Matthew Levine**, *Holy Grail Layout* (Three-Pane Application Shell).
- **W3C ARIA Landmarks**, Navigation, Main, and Complementary Regions.
