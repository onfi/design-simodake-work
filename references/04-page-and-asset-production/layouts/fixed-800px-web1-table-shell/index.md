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
1. **Stage 1 — Cake-Cut Canvas Partition** (`@references/00-aesthetics/canvas-partition-hierarchy`): On $\Omega = [0, 1]^2$ with $(X, Y) = (uW_{\text{vp}}, vH_{\text{vp}})$, let $w_s = \min(1, W_{\text{shell}} / W_{\text{vp}})$, $x_0 = \max\bigl(0,\, \tfrac{1 - w_s}{2}\bigr)$, $h_b = 90 / H_{\text{vp}}$, $w_n = W_{\text{nav}} / W_{\text{vp}}$, $\tilde{b}_x = b / W_{\text{vp}}$, $\tilde{b}_y = b / H_{\text{vp}}$, and $w_m = w_s - w_n - 3\tilde{b}_x$. Orthogonal boundary-to-boundary cuts $\Gamma_{\text{ortho}} = \{u = x_0,\, u = x_0 + w_n + \tilde{b}_x,\, u = x_0 + w_s,\, v = h_b + \tilde{b}_y\}$ slice $\Omega$ into the dominant content pane $F_{\text{main}} = R_{\text{main}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$) and $k \in [2, 5]$ subordinate faces ($F_1 = R_{\text{banner}}$, $F_2 = R_{\text{nav}}$, and outer viewport margin flanks $F_3, F_4$ when $W_{\text{vp}} > W_{\text{shell}}$). Across consecutive scroll frames $\Omega_n, \Omega_{n+1}$, the $25\%$ overlap preserves vertical shell-column continuity:
   $$\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$$
2. **Stage 2 — Face Capacity & Content Packing** (`@references/00-aesthetics/face-capacity-and-content-packing`): `compute_face_capacity(F_i, inset_px=cell_pad)` assigns `Paragraph+CTA` to $F_{\text{main}}$ (hyperlinked content pane), `Compact-Label+CTA` to $F_1$ (banner) and $F_2$ (navigation directory), and intentional empty margin to $F_3, F_4$.
3. **Stage 3 — Geometry–Typography–Media Coupling** (`@references/00-aesthetics/geometry-typography-coupling`): Decouple $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$: $\mathcal{G}$ renders the 1px structural table borders and bevel dividers; $\mathcal{P}$ holds optional banner or inline graphics clipped to $F_1, F_{\text{main}}$; $\mathcal{T}$ places unboxed directory links and body copy (`fill=none, border=none`, `mode=horizontal`, $0^\circ$) inset by `cell_pad`.

```text
function layout_web1_table_shell(W_vp, H_vp, shell_w, nav_w, cell_pad, border=1, prev_exit_cuts = []):
  # Stage 1: Orthogonal Cake-Cut Partition
  ws = min(1.0, shell_w / W_vp)
  x0 = max(0.0, (1.0 - ws) / 2)
  hb, wn, bx, by = 90 / H_vp, nav_w / W_vp, border / W_vp, border / H_vp
  cuts = ortho_cuts(Omega=[0,1]^2, v_cuts=[x0, x0 + wn + bx, x0 + ws], h_cuts=[hb + by], entry_cuts=prev_exit_cuts)
  faces = planar_subdivision(Omega, cuts)
  F_main = argmax(faces, key=area)   // mu(F_main) in [0.45, 0.72]

  # Stage 2: Face Capacity & Cell-Pad Packing
  capacities = { f.id: compute_face_capacity(f, W_vp, H_vp, inset_px=cell_pad) for f in faces }

  # Stage 3: G perpendicular P perpendicular T
  G_borders = cuts
  P_graphics = clip_media_to_faces([F_main], role="banner_or_inline")
  T_shell = couple_naked_typography(faces, mode="horizontal", fill=none, border=none)
  exit_cuts = extract_bottom_boundary_intersections(cuts, v=1.0)
  return { faces, capacities, G_borders, P_graphics, T_shell, exit_cuts }
```

## Grounded References & Standards
- **Early-Web Fixed-Viewport Tabular Shell**, 800×600 display-era centered container geometry with 1px structural cell rules.
- **W3C Box Model & Cell-Spacing Geometry**, deterministic fixed-pixel column partitioning.
