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
1. **Stage 1 — Cake-Cut Canvas Partition** (`@references/00-aesthetics/canvas-partition-hierarchy`): On $\Omega = [0, 1]^2$ with $(X, Y) = (uW_{\text{vp}}, vH)$ and normalized gutter $\tilde{g} = g / W_{\text{vp}}$, let $w_t = W_{\text{tree}} / W_{\text{vp}}$, $w_o = W_{\text{toc}} / W_{\text{vp}}$, and $w_p = \min\bigl(W_{\max}/W_{\text{vp}},\, 1 - w_t - w_o - 2\tilde{g}\bigr)$. Orthogonal boundary-to-boundary cuts $\Gamma_{\text{ortho}} = \{u = w_t,\, u = w_t + \tilde{g},\, u = 1 - w_o - \tilde{g},\, u = 1 - w_o\}$ slice $\Omega$ into the dominant central prose face $F_{\text{main}} = R_{\text{prose}}$ ($\mu(F_{\text{main}}) = w_p \in [0.45, 0.72]$) and $k \in [2, 5]$ subordinate faces ($F_1 = R_{\text{tree}}$ left navigation tree, $F_2 = R_{\text{toc}}$ right outline, plus optional top header/gutter bands). Across consecutive scroll frames $\Omega_n, \Omega_{n+1}$, the $25\%$ vertical overlap preserves vertical column seam continuity:
   $$\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$$
2. **Stage 2 — Face Capacity & Content Packing** (`@references/00-aesthetics/face-capacity-and-content-packing`): `compute_face_capacity(F_i)` assigns `Paragraph+CTA` to $F_{\text{main}}$ (optimal $640\text{–}820\text{px}$ prose measure) and `Compact-Label+CTA` to $F_1$ (tree items) and $F_2$ (on-page outline headings).
3. **Stage 3 — Geometry–Typography–Media Coupling** (`@references/00-aesthetics/geometry-typography-coupling`): Decouple $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$: $\mathcal{G}$ holds the vertical column dividers; $\mathcal{P}$ holds optional technical diagrams clipped inside $F_{\text{main}}$; $\mathcal{T}$ places unboxed prose, code labels, and tree links (`fill=none, border=none`, `mode=horizontal`, $0^\circ$) inset from each column boundary.

```text
function layout_docs_three_col(W_vp, H, tree_w, prose_max_w, toc_w, g, prev_exit_cuts = []):
  # Stage 1: Orthogonal Cake-Cut Partition
  wt, wo, g_norm = tree_w / W_vp, toc_w / W_vp, g / W_vp
  wp = clamp(1 - wt - wo - 2 * g_norm, 320 / W_vp, prose_max_w / W_vp)
  cuts = ortho_cuts(Omega=[0,1]^2, v_cuts=[wt, wt + g_norm, wt + g_norm + wp, 1 - wo], entry_cuts=prev_exit_cuts)
  faces = planar_subdivision(Omega, cuts)
  F_main = argmax(faces, key=area)   // mu(F_main) in [0.45, 0.72]

  # Stage 2: Face Capacity & Role Assignment
  capacities = { f.id: compute_face_capacity(f, W_vp, H) for f in faces }

  # Stage 3: G perpendicular P perpendicular T
  G_dividers = cuts
  P_diagrams = clip_media_to_faces([F_main], role="diagram")
  T_prose = couple_naked_typography(faces, mode="horizontal", fill=none, border=none)
  exit_cuts = extract_bottom_boundary_intersections(cuts, v=1.0)
  return { faces, capacities, G_dividers, P_diagrams, T_prose, exit_cuts }
```

## Grounded References & Standards
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style*.
- **Nielsen Norman Group**, Information Architecture & Scannable Documentation.
