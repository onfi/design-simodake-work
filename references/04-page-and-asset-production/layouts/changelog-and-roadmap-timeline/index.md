# Layout: Changelog and Roadmap Timeline

`@references/04-page-and-asset-production/layouts/changelog-and-roadmap-timeline(spine_x=180px, node_r=6px, entry_gap=48px)`

## Intent & Definition
Chronological vertical spine anchoring dated release badges on the left with structured release notes, media previews, and status tags on the right.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `spine_x` | length | $120\text{–}240\text{px}$ | `180px` | Horizontal offset of the vertical timeline axis |
| `node_r` | length | $4\text{–}8\text{px}$ | `6px` | Radius of each chronological milestone marker |
| `entry_gap` | length | $32\text{–}64\text{px}$ | `48px` | Vertical spacing between consecutive releases |

## Formula & Procedural Algorithm
1. **Stage 1 — Cake-Cut Canvas Partition** (`@references/00-aesthetics/canvas-partition-hierarchy`): On $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$, let $u_s = x_{\text{spine}} / W$ and $\tilde{g} = g_{\text{entry}} / H$. Orthogonal boundary-to-boundary cuts $\Gamma_{\text{ortho}} = \{u = u_s,\, v = v_{\text{head}},\, v = v_{\text{foot}}\}$ slice $\Omega$ into the dominant release-notes body face $F_{\text{main}}$ ($u \ge u_s + \delta_r$, $\mu(F_{\text{main}}) \in [0.45, 0.72]$) and $k \in [2, 5]$ subordinate faces ($F_1$ header/filter bar, $F_2$ left chronological date rail $u \le u_s - \delta_l$, $F_3$ roadmap footer). Within $F_{\text{main}}$ and $F_2$, entry cuts $v = y_i = \sum_{k=0}^{i-1}(h_k + \tilde{g})$ define $R_{\text{date}, i} = [0, u_s - \delta_l] \times [y_i, y_i + h_d]$ and $R_{\text{body}, i} = [u_s + \delta_r, 1] \times [y_i, y_i + h_i]$. Across consecutive scroll frames $\Omega_n, \Omega_{n+1}$, the $25\%$ vertical overlap preserves spine-cut continuity:
   $$\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$$
2. **Stage 2 — Face Capacity & Content Packing** (`@references/00-aesthetics/face-capacity-and-content-packing`): `compute_face_capacity(F_i)` assigns `Paragraph+CTA` to $F_{\text{main}}$ (structured release notes and status tags), `Compact-Label+CTA` to $F_1$, and `Micro-Badge` / date-chip capacity to $F_2$.
3. **Stage 3 — Geometry–Typography–Media Coupling** (`@references/00-aesthetics/geometry-typography-coupling`): Decouple $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$: $\mathcal{G}$ renders the vertical spine $u = u_s$, entry dividers $v = y_i$, and milestone node circles $\mathbf{p}_i(\theta) = (u_s, y_i + \tfrac{h_d}{2}) + (\tfrac{r}{W}\cos\theta, \tfrac{r}{H}\sin\theta)$; $\mathcal{P}$ holds clipped release media previews inside $F_{\text{main}}$; $\mathcal{T}$ places unboxed dates and release prose (`fill=none, border=none`, `mode=horizontal`, $0^\circ$).

```text
function layout_timeline(W, H, entries, spine_x, node_r, entry_gap, prev_exit_cuts = []):
  # Stage 1: Orthogonal Cake-Cut Partition
  us = spine_x / W
  cuts = ortho_cuts(Omega=[0,1]^2, v_cuts=[us], h_cuts=[0.10, 0.92], entry_cuts=prev_exit_cuts)
  faces = planar_subdivision(Omega, cuts)
  F_main = argmax(faces, key=area)   // mu(F_main) in [0.45, 0.72]

  # Stage 2: Face Capacity & Entry Packing
  capacities = { f.id: compute_face_capacity(f, W, H) for f in faces }
  dl, dr, hd = 24 / W, 32 / W, 24 / H
  y, nodes = 0.10, []
  for entry in entries:
    hi = entry.height / H
    nodes.append((omega_rect(0, us - dl, y, y + hd), (us, y + hd / 2), node_r, omega_rect(us + dr, 1.0, y, y + hi)))
    y += hi + entry_gap / H

  # Stage 3: G perpendicular P perpendicular T
  G_spine = [cuts, milestone_circles(nodes)]
  P_media = clip_media_to_faces([F_main], role="release_preview")
  T_notes = couple_naked_typography(nodes, mode="horizontal", fill=none, border=none)
  exit_cuts = extract_bottom_boundary_intersections(cuts, v=1.0)
  return { faces, capacities, nodes, G_spine, P_media, T_notes, exit_cuts }
```

## Grounded References & Standards
- **Edward Tufte (1983)**, *The Visual Display of Quantitative Information* (Chronological Axes).
- **Keep a Changelog (v1.1.0)**, Structured Release Note Taxonomy.
