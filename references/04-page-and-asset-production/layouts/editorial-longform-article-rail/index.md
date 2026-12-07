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
1. **Stage 1 — Cake-Cut Canvas Partition** (`@references/00-aesthetics/canvas-partition-hierarchy`): On $\Omega = [0, 1]^2$ with $(X, Y) = (uW_{\text{vp}}, vH)$, let $w_p = W_{\text{prose}}(66\text{ch}) / W_{\text{vp}}$, $w_r = W_{\text{rail}} / W_{\text{vp}}$, $\tilde{g} = g_{\text{rail}} / W_{\text{vp}}$, and $x_p = \max\bigl(24 / W_{\text{vp}},\, \tfrac{1 - (w_p + \tilde{g} + w_r)}{2}\bigr)$. Orthogonal boundary-to-boundary cuts $\Gamma_{\text{ortho}} = \{u = x_p,\, u = x_p + w_p,\, u = x_p + w_p + \tilde{g},\, u = x_p + w_p + \tilde{g} + w_r\}$ slice $\Omega$ into the dominant prose face $F_{\text{main}} = R_{\text{prose}}$ ($\mu(F_{\text{main}}) = w_p \in [0.45, 0.72]$) and $k \in [2, 5]$ subordinate faces ($F_1 = R_{\text{rail}}$ marginalia rail, $F_2$ left margin flank, $F_3$ right margin flank). Across consecutive scroll frames $\Omega_n, \Omega_{n+1}$, the $25\%$ vertical overlap preserves vertical column seam continuity:
   $$\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$$
2. **Stage 2 — Face Capacity & Content Packing** (`@references/00-aesthetics/face-capacity-and-content-packing`): `compute_face_capacity(F_i)` assigns `Paragraph+CTA` to $F_{\text{main}}$ (optimal $55\text{–}75\text{ch}$ reading measure), `Compact-Label+CTA` to $F_1$ (footnotes, TOC anchors, pull-quotes), and intentional whitespace to $F_2, F_3$.
3. **Stage 3 — Geometry–Typography–Media Coupling** (`@references/00-aesthetics/geometry-typography-coupling`): Decouple $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$: $\mathcal{G}$ holds hairline rail dividers; $\mathcal{P}$ holds optional editorial figures clipped to $F_{\text{main}}$; $\mathcal{T}$ places unboxed longform prose and marginalia (`fill=none, border=none`, `mode=horizontal`, $0^\circ$).

```text
function layout_longform_rail(W_vp, H, prose_px, rail_w, rail_gap, prev_exit_cuts = []):
  # Stage 1: Orthogonal Cake-Cut Partition
  wp, wr, g_norm = prose_px / W_vp, rail_w / W_vp, rail_gap / W_vp
  xp = max(24 / W_vp, (1 - (wp + g_norm + wr)) / 2)
  cuts = ortho_cuts(Omega=[0,1]^2, v_cuts=[xp, xp + wp, xp + wp + g_norm, xp + wp + g_norm + wr], entry_cuts=prev_exit_cuts)
  faces = planar_subdivision(Omega, cuts)
  F_main = argmax(faces, key=area)   // mu(F_main) in [0.45, 0.72]

  # Stage 2: Face Capacity & Role Assignment
  capacities = { f.id: compute_face_capacity(f, W_vp, H) for f in faces }

  # Stage 3: G perpendicular P perpendicular T
  G_rules = cuts
  P_figures = clip_media_to_faces([F_main], role="editorial_figure")
  T_article = couple_naked_typography(faces, mode="horizontal", fill=none, border=none)
  exit_cuts = extract_bottom_boundary_intersections(cuts, v=1.0)
  return { faces, capacities, G_rules, P_figures, T_article, exit_cuts }
```

## Grounded References & Standards
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (45–75ch Measure).
- **Jan Tschichold**, *The Form of the Book* (Marginalia & Reading Proportions).
