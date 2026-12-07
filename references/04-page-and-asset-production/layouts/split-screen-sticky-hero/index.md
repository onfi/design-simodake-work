# Layout: Split-Screen Sticky Hero

`@references/04-page-and-asset-production/layouts/split-screen-sticky-hero(split_ratio=0.5, sticky_side=right, gap=0px)`

## Intent & Definition
Dual-column viewport-height composition pairing a fixed or sticky visual/interactive pane on one side with a scrollable narrative or conversion column on the other.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `split_ratio` | proportion | $0.40\text{–}0.60$ | `0.5` | Width fraction allocated to the primary column |
| `sticky_side` | enum | `left` | `right` | `right` | Side pinned to the viewport during scroll |
| `gap` | length | $0\text{–}32\text{px}$ | `0px` | Gutter between the two split panes |

## Formula & Procedural Algorithm
On the normalized viewport canvas $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH_{\text{vp}})$) with split ratio $r = \text{split\_ratio}$ and normalized gutter $g_u = g / W$, apply the 3-stage pipeline:
1. **Stage 1 — Canvas Partition (`@references/00-aesthetics/canvas-partition-hierarchy`)**: Orthogonal cuts $\Gamma_{\text{ortho}}$ ($u = w_L$ plus horizontal sub-cuts inside the scrolling column) slice $\Omega$ boundary-to-boundary into dominant visual/sticky pane $F_{\text{main}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$) and $k \in [2, 5]$ narrative/CTA sub-faces:
   $$R_{\text{left}} = [0,\; w_L] \times [0, 1], \quad R_{\text{right}} = [w_L + g_u,\; 1] \times [0, 1], \quad w_L = r(1 - g_u), \quad w_R = (1 - r)(1 - g_u)$$
   with sticky vertical clamp $y_{\text{pin}} = \text{clamp}(y_{\text{scroll}}, 0, \max(0, H_{\text{content}} - H_{\text{vp}}))$. Web scroll-overlap ($25\%$) seam continuity holds: $\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$ along the persistent vertical split $u = w_L$.
2. **Stage 2 — Face Capacity (`@references/00-aesthetics/face-capacity-and-content-packing`)**: For each pane/sub-face $F_i \in \{R_{\text{left}}, R_{\text{right}}, F_1, \dots, F_k\}$, `compute_face_capacity(F_i, W, H_vp)` computes $R_{\text{in}}(F_i) \subset F_i^{\text{safe}}$ and assigns `"Paragraph+CTA"`, `"Compact-Label+CTA"`, or `"Micro-Badge"` tiers.
3. **Stage 3 — $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$ Coupling (`@references/00-aesthetics/geometry-typography-coupling`)**: The split seam and horizontal section dividers belong to $\mathcal{G}$, sticky visual media clips to the sticky pane in $\mathcal{P}$, and unboxed narrative/CTA typography $T_j \in \mathcal{T}$ ($\operatorname{fill} = \emptyset$, $\operatorname{border} = \emptyset$) uses `mode=horizontal` ($0^\circ$) with APCA $|L^c| \ge 75$.

```text
function layout_split_sticky(W, H_vp, r, g, scroll_y, content_h, sticky_side="right", k=2, prev_exit_cuts=[]):
  part = slice_canvas_like_cake(W, H_vp, cut_generator=ortho_cuts, main_share=clamp(r, 0.45, 0.72), k=k, prev_exit_cuts=prev_exit_cuts)
  g_u = g / W
  w_L, w_R = r * (1.0 - g_u), (1.0 - r) * (1.0 - g_u)
  R_left, R_right = rect(0.0, 0.0, w_L, 1.0), rect(w_L + g_u, 0.0, w_R, 1.0)
  y_pin = clamp(scroll_y, 0, max(0, content_h - H_vp))
  caps = { f: compute_face_capacity(f, W, H_vp) for f in [R_left, R_right] }
  scroll_pane = R_left if sticky_side == "right" else R_right
  T_copy = couple_naked_typography(scroll_pane, narrative_copy, mode="horizontal", d0=0.018, tau_deg=0.0)
  return { part: part, panes: (scale(R_left, W, H_vp), scale(R_right, W, H_vp)), y_pin: y_pin, sticky_side: sticky_side, capacities: caps, T: T_copy }
```

## Grounded References & Standards
- **Jan Tschichold**, *The Form of the Book* (Asymmetric & Dual-Page Tension).
- **CSS Positioned Layout Module Level 3**, Sticky Positioning Geometry.
