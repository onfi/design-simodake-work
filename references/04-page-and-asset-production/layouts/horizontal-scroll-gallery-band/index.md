# Layout: Horizontal Scroll Gallery Band

`@references/04-page-and-asset-production/layouts/horizontal-scroll-gallery-band(card_w=420px, gap=24px, snap_align=start)`

## Intent & Definition
Lateral media strip translating vertical wheel or touch gestures into horizontal translation with optional scroll-snap detents and edge fade affordances.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `card_w` | length | $280\text{–}640\text{px}$ | `420px` | Fixed or fluid width of each gallery item |
| `gap` | length | $16\text{–}32\text{px}$ | `24px` | Horizontal spacing between adjacent cards |
| `snap_align` | enum | `start` | `center` | `start` | Scroll-snap alignment detent per item |

## Formula & Procedural Algorithm
1. **Stage 1 — Cake-Cut Canvas Partition** (`@references/00-aesthetics/canvas-partition-hierarchy`): On $\Omega = [0, 1]^2$ with $(X, Y) = (uW_{\text{vp}}, vH)$, strip/orthogonal cuts $\Gamma_{\text{strip}} = \{v = v_{\text{head}},\, v = v_{\text{foot}}\}$ slice $\Omega$ into the dominant lateral gallery band $F_{\text{main}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$) and $k \in [2, 5]$ subordinate faces ($F_1$ section header/controls, $F_2$ scroll-progress & snap-affordance footer). Inside $F_{\text{main}}$ mapped to $W_{\text{track}} = N \cdot W_{\text{card}} + (N - 1)g$ with $w_c = W_{\text{card}}/W_{\text{track}}$ and $\tilde{g} = g/W_{\text{track}}$, perpendicular card cuts $u = k(w_c + \tilde{g})$ define $R_{\text{card}, k} = [k(w_c + \tilde{g}),\, k(w_c + \tilde{g}) + w_c] \times [v_{\text{head}}, v_{\text{foot}}]$ and snap-aligned viewport $R_{\text{vp}} = [u_{\text{snap}}, u_{\text{snap}} + W_{\text{vp}}/W_{\text{track}}]$. Across consecutive vertical scroll frames $\Omega_n, \Omega_{n+1}$, the $25\%$ overlap preserves seam continuity:
   $$\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$$
2. **Stage 2 — Face Capacity & Content Packing** (`@references/00-aesthetics/face-capacity-and-content-packing`): `compute_face_capacity(F_i)` assigns media + `Compact-Label+CTA` caption capacity to each card $R_{\text{card}, k}$ inside $F_{\text{main}}$, `Compact-Label+CTA` to $F_1$ (title + lateral triggers), and `Micro-Badge` to $F_2$ (snap detent indicator).
3. **Stage 3 — Geometry–Typography–Media Coupling** (`@references/00-aesthetics/geometry-typography-coupling`): Decouple $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$: $\mathcal{G}$ holds band dividers and card frame borders; $\mathcal{P}$ holds clipped gallery media inside each $R_{\text{card}, k}$; $\mathcal{T}$ places unboxed card titles and band controls (`fill=none, border=none`, `mode=horizontal`, $0^\circ$).

```text
function layout_horizontal_band(N, W_vp, H, card_w, gap, scroll_x, prev_exit_cuts = []):
  # Stage 1: Strip / Orthogonal Cake-Cut Partition
  cuts = strip_cuts(Omega=[0,1]^2, h_cuts=[0.16, 0.86], entry_cuts=prev_exit_cuts)
  faces = planar_subdivision(Omega, cuts)
  F_main = argmax(faces, key=area)   // mu(F_main) in [0.45, 0.72]
  track_w = N * card_w + (N - 1) * gap
  wc, g_norm = card_w / track_w, gap / track_w
  active_idx = clamp(round((scroll_x / track_w) / (wc + g_norm)), 0, N - 1)
  u_snap = active_idx * (wc + g_norm)
  R_cards = [omega_rect(k * (wc + g_norm), k * (wc + g_norm) + wc, 0.16, 0.86) for k in range(N)]

  # Stage 2: Face Capacity & Role Assignment
  capacities = { f.id: compute_face_capacity(f, W_vp, H) for f in faces }

  # Stage 3: G perpendicular P perpendicular T
  G_track = [cuts, R_cards]
  P_gallery = clip_media_to_faces(R_cards, role="gallery_item")
  T_labels = couple_naked_typography([F_1, F_2] + R_cards, mode="horizontal", fill=none, border=none)
  exit_cuts = extract_bottom_boundary_intersections(cuts, v=1.0)
  return { faces, capacities, track_w, u_snap, R_cards, G_track, P_gallery, T_labels, exit_cuts }
```

## Grounded References & Standards
- **W3C CSS Scroll Snap Module Level 1**, Snapport & Snap Area Alignment.
- **Ben Shneiderman (1996)**, *The Eyes Have It* (Overview & Panning).
