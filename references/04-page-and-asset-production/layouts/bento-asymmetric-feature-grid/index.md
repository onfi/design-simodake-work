# Layout: Bento Asymmetric Feature Grid

`@references/04-page-and-asset-production/layouts/bento-asymmetric-feature-grid(cols=12, gap=16px, min_card_span=4)`

## Intent & Definition
Modular multi-cell grid combining heterogeneous card spans (2x1, 1x2, 2x2) within a strict orthogonal track system to present varied feature hierarchies simultaneously.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cols` | integer | $6\text{–}12$ | `12` | Base orthogonal column count |
| `gap` | length | $12\text{–}24\text{px}$ | `16px` | Uniform gutter between grid cells |
| `min_card_span` | columns | $3\text{–}6$ | `4` | Minimum column span per feature card on desktop |

## Formula & Procedural Algorithm
1. **Stage 1 — Cake-Cut Canvas Partition** (`@references/00-aesthetics/canvas-partition-hierarchy`): On $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$, normalized gutter $\tilde{g} = g / W$, and unit column track $\tilde{u} = \frac{1 - \tilde{g}(C - 1)}{C}$, boundary-to-boundary orthogonal cuts $\Gamma_{\text{ortho}} = \{u = u_i,\, v = v_j\}$ aligned to the $C$-column grid slice $\Omega$ into a dominant hero bento face $F_{\text{main}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$) and $k \in [2, 5]$ subordinate feature faces $\{F_1, \dots, F_k\}$. Each heterogeneous cell with span $(s_c, s_r)$ at $(c, r)$ occupies $R_{c,r} = [x_0, x_0 + w_s] \times [y_0, y_0 + h_s] \subset \Omega$ with $w_s = s_c \tilde{u} + (s_c - 1)\tilde{g}$ and $h_s = \frac{W}{H}(s_r \tilde{u} + (s_r - 1)\tilde{g})$. Across consecutive scroll frames $\Omega_n, \Omega_{n+1}$, the $25\%$ vertical overlap preserves vertical track-cut continuity:
   $$\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$$
2. **Stage 2 — Face Capacity & Content Packing** (`@references/00-aesthetics/face-capacity-and-content-packing`): `compute_face_capacity(F_i)` evaluates each bento cell's inscribed rectangle $R_{\text{in}}(F_i)$: $F_{\text{main}}$ receives `Paragraph+CTA` (primary feature narrative + visual), while $2\times 1$ and $1\times 1$ faces $\{F_1, \dots, F_k\}$ are bounded to `Compact-Label+CTA` or `Micro-Badge`.
3. **Stage 3 — Geometry–Typography–Media Coupling** (`@references/00-aesthetics/geometry-typography-coupling`): Decouple $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$: $\mathcal{G}$ renders the orthogonal grid cuts and card frame boundaries; $\mathcal{P}$ holds clipped media/diagrams inside designated faces; $\mathcal{T}$ places unboxed headlines and feature copy (`fill=none, border=none`, `mode=horizontal`, $0^\circ$) inset by $d_0$ from face boundaries.

```text
function place_bento_grid(W, H, C, g, spans, prev_exit_cuts = []):
  # Stage 1: Orthogonal Cake-Cut Partition on C-column track
  g_norm = g / W
  u_norm = (1 - g_norm * (C - 1)) / C
  cuts = ortho_cuts(Omega=[0,1]^2, track_u=u_norm, gutter=g_norm, spans=spans, entry_cuts=prev_exit_cuts)
  faces = planar_subdivision(Omega, cuts)
  F_main = argmax(faces, key=area)   // mu(F_main) in [0.45, 0.72]

  # Stage 2: Face Capacity & Role Assignment
  capacities = { f.id: compute_face_capacity(f, W, H) for f in faces }

  # Stage 3: G perpendicular P perpendicular T
  G_frames = cuts
  P_media = clip_media_to_faces(faces, role="visual")
  T_copy = couple_naked_typography(faces, mode="horizontal", fill=none, border=none)
  exit_cuts = extract_bottom_boundary_intersections(cuts, v=1.0)
  return { faces, capacities, G_frames, P_media, T_copy, exit_cuts }
```

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
- **W3C CSS Grid Layout Module Level 2**, Implicit & Explicit Track Sizing.
