# Layout: Hyper-Annotated Marginalia Spread

`@references/04-page-and-asset-production/layouts/hyper-annotated-marginalia-spread(core_width_pct=44, margin_tiers=3, note_scale=0.74)`

## Intent & Definition
Multi-tiered scholarly or critical-edition spread surrounding a compact central primary text with dense, cross-referenced outer, inner, and bottom commentary rails linked by callout indices and hairline leader rules.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `core_width_pct` | percent | $36\text{–}52$ | `44` | Percentage of page width dedicated to the central primary text block |
| `margin_tiers` | integer | $2\text{–}4$ | `3` | Number of distinct marginalia commentary tiers flanking the core text |
| `note_scale` | ratio | $0.65\text{–}0.85$ | `0.74` | Font-size ratio of marginalia annotations relative to primary body copy |

## Formula & Procedural Algorithm
1. **Stage 1 — Cake-Cut Canvas Partition** (`@references/00-aesthetics/canvas-partition-hierarchy`): On $\Omega = [0, 1]^2$ with $(X, Y) = (uW_{\text{page}}, vH)$ and $\tilde{g} = g / W_{\text{page}}$, let $w_{\text{core}} = p_{\text{core}} / 100$ and $w_{\text{tier}} = \frac{1 - w_{\text{core}} - (T + 1)\tilde{g}}{T}$. Orthogonal boundary-to-boundary cuts $\Gamma_{\text{ortho}} = \{u = x_{\text{core}},\, u = x_{\text{core}} + w_{\text{core}},\, v = 0.12,\, v = 0.80\}$ ($x_{\text{core}} = 2\tilde{g} + w_{\text{tier}}$) slice $\Omega$ into the dominant primary text face $F_{\text{main}} = R_{\text{core}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$) and $k \in [2, 5]$ subordinate commentary faces (flanking marginalia tiers $F_1, F_2$, bottom apparatus rail $F_3$, and running header $F_4$), with monotonic vertical note packing $y_{\text{note}, i} = \max\bigl(y_{\text{ref}, i},\, y_{\text{note}, i-1} + h_{i-1} + \tilde{g}_{\min}\bigr)$. Across consecutive scroll frames $\Omega_n, \Omega_{n+1}$, the $25\%$ overlap preserves vertical tier-cut continuity:
   $$\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$$
2. **Stage 2 — Face Capacity & Content Packing** (`@references/00-aesthetics/face-capacity-and-content-packing`): `compute_face_capacity(F_i)` assigns `Paragraph+CTA` to $F_{\text{main}}$ (primary scholarly text), `Compact-Label+CTA` to marginalia tiers $F_1, F_2, F_3$ (scaled by `note_scale=0.74`), and `Micro-Badge` to $F_4$ (folio & section running heads).
3. **Stage 3 — Geometry–Typography–Media Coupling** (`@references/00-aesthetics/geometry-typography-coupling`): Decouple $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$: $\mathcal{G}$ renders hairline tier dividers and callout leader rules; $\mathcal{P}$ holds optional plates or diagrams clipped to $F_{\text{main}}$; $\mathcal{T}$ places unboxed primary prose and marginalia annotations (`fill=none, border=none`, `mode=horizontal`, $0^\circ$).

```text
function layout_hyper_marginalia(W_page, H, core_width_pct, margin_tiers, note_scale, gap, prev_exit_cuts = []):
  # Stage 1: Orthogonal Cake-Cut Partition
  w_core = core_width_pct / 100.0
  g_norm = gap / W_page
  w_tier = (1.0 - w_core - (margin_tiers + 1) * g_norm) / margin_tiers
  x_core = 2 * g_norm + w_tier
  cuts = ortho_cuts(Omega=[0,1]^2, v_cuts=[x_core, x_core + w_core], h_cuts=[0.12, 0.80], entry_cuts=prev_exit_cuts)
  faces = planar_subdivision(Omega, cuts)
  F_main = argmax(faces, key=area)   // mu(F_main) in [0.45, 0.72]

  # Stage 2: Face Capacity & Monotonic Annotation Packing
  capacities = { f.id: compute_face_capacity(f, W_page, H) for f in faces }
  R_tiers = partition_surrounding_rails(F_main, w_tier, margin_tiers, g_norm)

  # Stage 3: G perpendicular P perpendicular T
  G_leaders = [cuts, leader_rules(F_main, R_tiers)]
  P_plates = clip_media_to_faces([F_main], role="editorial_plate")
  T_apparatus = couple_naked_typography([F_main] + R_tiers, mode="horizontal", scale=note_scale, fill=none, border=none)
  exit_cuts = extract_bottom_boundary_intersections(cuts, v=1.0)
  return { faces, capacities, R_tiers, G_leaders, P_plates, T_apparatus, exit_cuts }
```

## Grounded References & Standards
- **Critical Apparatus & Multi-Tier Marginalia**, concentric commentary framing for dense scholarly cross-referencing.
- **Collision-Free Vertical Anchor Packing**, monotonic $y$-offset resolution preventing overlapping margin notes.
