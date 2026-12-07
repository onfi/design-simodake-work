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
1. **Stage 1 — Cake-Cut Canvas Partition** (`@references/00-aesthetics/canvas-partition-hierarchy`): On $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$ and $\Delta y = H_{\text{row}} / H$, orthogonal boundary-to-boundary cuts $\Gamma_{\text{ortho}} = \{u = u_0,\, v = v_{\text{head}},\, v = v_{\text{foot}}\}$ slice $\Omega$ into the dominant interactive index-list face $F_{\text{main}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$) and $k \in [2, 5]$ secondary faces ($F_1$ header/filter bar, $F_2$ pinned/floating preview stage $R_{\text{prev}}$ of width $w_p = W_{\text{preview}}/W$ and height $h_p = \frac{w_p W}{\text{preview\_aspect}\cdot H}$, $F_3$ index footer). Within $F_{\text{main}}$, horizontal row cuts $v = i\,\Delta y$ subdivide the list without vertical layout shift. Across consecutive scroll frames $\Omega_n, \Omega_{n+1}$, the $25\%$ vertical overlap preserves seam continuity:
   $$\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$$
2. **Stage 2 — Face Capacity & Content Packing** (`@references/00-aesthetics/face-capacity-and-content-packing`): `compute_face_capacity(F_i)` assigns `Compact-Label+CTA` to each row slice inside $F_{\text{main}}$ (project title, year, discipline), `Compact-Label+CTA` to $F_1$, and `Micro-Badge` to $F_3$, while $F_2$ reserves its inscribed rectangle for the hover/focus preview.
3. **Stage 3 — Geometry–Typography–Media Coupling** (`@references/00-aesthetics/geometry-typography-coupling`): Decouple $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$: $\mathcal{G}$ renders hairline row dividers $v = i\,\Delta y$ and vertical column rules; $\mathcal{P}$ renders the clipped preview image at `preview_aspect` inside $R_{\text{prev}}$; $\mathcal{T}$ places unboxed index labels (`fill=none, border=none`, `mode=horizontal`, $0^\circ$) along each row baseline.

```text
function resolve_hover_index(W, H, pointer_x, pointer_y, row_h, prev_w, aspect, prev_exit_cuts = []):
  # Stage 1: Orthogonal Cake-Cut Partition
  dy = row_h / H
  cuts = ortho_cuts(Omega=[0,1]^2, v_cuts=[0.64], h_cuts=[0.10, 0.90], entry_cuts=prev_exit_cuts)
  faces = planar_subdivision(Omega, cuts)
  F_main = argmax(faces, key=area)   // mu(F_main) in [0.45, 0.72]

  # Stage 2: Face Capacity & Hover Preview Bounds
  capacities = { f.id: compute_face_capacity(f, W, H) for f in faces }
  idx = floor((pointer_y / H) / dy)
  wp = prev_w / W
  hp = (wp * W) / (aspect * H)
  R_prev = omega_rect(pointer_x / W + 24 / W, pointer_x / W + 24 / W + wp, pointer_y / H - hp / 2, pointer_y / H + hp / 2)

  # Stage 3: G perpendicular P perpendicular T
  G_lines = [cuts, row_dividers(F_main, dy)]
  P_preview = clip_media(R_prev, aspect=aspect)
  T_rows = couple_naked_typography(G_lines, mode="horizontal", fill=none, border=none)
  exit_cuts = extract_bottom_boundary_intersections(cuts, v=1.0)
  return { faces, capacities, idx, R_prev, G_lines, P_preview, T_rows, exit_cuts }
```

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design* (Tabular Index).
- **W3C ARIA Authoring Practices**, Keyboard-Accessible Listbox & Preview.
