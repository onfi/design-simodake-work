# Layout Deep-Dive: Expressive, Spatial & Layered

`@references/04-page-and-asset-production/layouts/expressive-spatial-layered(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition
Multi-plane spatial composition using broken-grid overlaps, proportional geometric scaling, and bounded occlusion thresholds to establish depth hierarchy.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
1. **Stage 1 — Cake-Cut Canvas Partition** (`@references/00-aesthetics/canvas-partition-hierarchy`): On $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$, orthogonal boundary-to-boundary cuts $\Gamma_{\text{ortho}} = \{u = u_1,\, v = v_1\}$ slice $\Omega$ into the dominant base plane $F_{\text{main}} = R_{\text{bg}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$) and $k \in [2, 5]$ subordinate planes $\{F_1, \dots, F_k\}$. A foreground layer $R_{\text{fg}, 0}$ with centroid $\mathbf{c}$ undergoes proportional scaling $\lambda = \text{scale\_factor}$ and translation $\mathbf{t} = (\text{offset\_ratio}\cdot w_c, -32/H)$ to $R'_{\text{fg}} = (\lambda(R_{\text{fg},0} - \mathbf{c}) + \mathbf{c} + \mathbf{t}) \cap \Omega$ with bounded occlusion $\frac{\mu(R'_{\text{fg}} \cap R_{\text{bg}})}{\mu(R'_{\text{fg}})} \le 0.15$. Across consecutive scroll frames $\Omega_n, \Omega_{n+1}$, the $25\%$ vertical overlap preserves seam continuity:
   $$\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$$
2. **Stage 2 — Face Capacity & Content Packing** (`@references/00-aesthetics/face-capacity-and-content-packing`): `compute_face_capacity(F_i)` evaluates each plane's unoccluded inscribed rectangle $R_{\text{in}}(F_i \setminus R'_{\text{fg}})$: $F_{\text{main}}$ receives `Paragraph+CTA`, while subordinate planes $\{F_1, \dots, F_k\}$ receive `Compact-Label+CTA` or `Micro-Badge`.
3. **Stage 3 — Geometry–Typography–Media Coupling** (`@references/00-aesthetics/geometry-typography-coupling`): Decouple $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$: $\mathcal{G}$ holds the plane boundaries and spatial depth frames; $\mathcal{P}$ holds clipped foreground/background media; $\mathcal{T}$ places unboxed typography (`fill=none, border=none`, `mode=horizontal`, $0^\circ$, APCA $|L^c| \ge \text{contrast\_floor}$) inside collision-free pockets.

```text
function place_broken_overlap(W, H, R_fg0, col_w, scale_factor, offset_ratio = 0.35, prev_exit_cuts = []):
  # Stage 1: Orthogonal Cake-Cut Partition + Bounded Overlap
  cuts = ortho_cuts(Omega=[0,1]^2, v_cuts=[0.62], h_cuts=[0.22], entry_cuts=prev_exit_cuts)
  faces = planar_subdivision(Omega, cuts)
  F_main = argmax(faces, key=area)   // mu(F_main) in [0.45, 0.72]
  t = (offset_ratio * (col_w / W), -32 / H)
  R_fg = intersect(similarity_transform(R_fg0, scale=scale_factor, theta=0, t=t), Omega)
  assert area(intersect(R_fg, F_main)) / area(R_fg) <= 0.15

  # Stage 2: Face Capacity & Unoccluded Role Assignment
  capacities = { f.id: compute_face_capacity(diff(f, R_fg), W, H) for f in faces }

  # Stage 3: G perpendicular P perpendicular T
  G_planes = cuts
  P_layered = clip_media_to_faces([R_fg], role="foreground_depth")
  T_copy = couple_naked_typography(faces, mode="horizontal", fill=none, border=none)
  exit_cuts = extract_bottom_boundary_intersections(cuts, v=1.0)
  return { faces, R_fg, capacities, G_planes, P_layered, T_copy, exit_cuts }
```

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design* (asymmetric balance).
- **ISO 216**, full-bleed trim & safe-zone geometry.
