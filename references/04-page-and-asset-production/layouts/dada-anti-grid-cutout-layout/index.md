# Layout: Dada Anti-Grid Cutout

`@references/04-page-and-asset-production/layouts/dada-anti-grid-cutout-layout(jitter_deg=9, scale_variance=2.8, overlap_pct=14)`

## Intent & Definition
Deliberately fragmented, anti-hierarchical collage layout combining mismatched typographic scales, clipped cutout fragments, and multi-angle micro-rotations to disrupt linear reading order and evoke tactile print-collage immediacy.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `jitter_deg` | degrees | $2\text{–}18$ | `9` | Maximum absolute angular perturbation applied per cutout fragment |
| `scale_variance` | ratio | $1.5\text{–}4.5$ | `2.8` | Multiplicative spread between smallest and largest fragment type scales |
| `overlap_pct` | percent | $5\text{–}30$ | `14` | Maximum allowed bounding-box intersection ratio between adjacent fragments |

## Formula & Procedural Algorithm
1. **Stage 1 — Cake-Cut Canvas Partition** (`@references/00-aesthetics/canvas-partition-hierarchy`): On $\Omega = [0, 1]^2$, oblique boundary-to-boundary cuts $\Gamma_{\text{diag}} = \{a_i u + b_i v = c_i\}$ slice $\Omega$ into a dominant collage anchor face $F_{\text{main}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$) and $k \in [2, 5]$ asymmetric polygonal faces $\{F_1, \dots, F_k\}$. Within these faces, cutout fragments $R_{\text{base}, i}$ undergo similarity transforms $R'_i = \lambda_i \mathbf{R}(\theta_i)(R_{\text{base}, i} - \mathbf{c}_i) + \mathbf{c}_i + \mathbf{t}_i \subset \Omega$ with $\lambda_i = v^{u_i}$, $\theta_i \in [-\theta_{\max}, \theta_{\max}]$, and bounded overlap $\operatorname{IoU}(R'_i, R'_j) \le \frac{\text{overlap\_pct}}{100}$. Across scroll frames $\Omega_n, \Omega_{n+1}$, the $25\%$ overlap preserves oblique cut continuity:
   $$\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$$
2. **Stage 2 — Face Capacity & Content Packing** (`@references/00-aesthetics/face-capacity-and-content-packing`): `compute_face_capacity(F_i)` evaluates each polygonal face's inscribed rectangle $R_{\text{in}}(F_i)$ and edge-parallel strip $L_{\parallel}(F_i)$: $F_{\text{main}}$ receives `Paragraph+CTA` for the core readable anchor, while skewed secondary faces $\{F_1, \dots, F_k\}$ are bounded to `Compact-Label+CTA`, `Micro-Badge`, or `Edge-Parallel-or-Icon-Only`.
3. **Stage 3 — Geometry–Typography–Media Coupling** (`@references/00-aesthetics/geometry-typography-coupling`): Decouple $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$: $\mathcal{G}$ holds oblique cut chords and cutout frame contours; $\mathcal{P}$ holds clipped collage media fragments; $\mathcal{T}$ places unboxed typography (`fill=none, border=none`) using `mode=parallel` or `edge_lerp` (perturbed by $\theta_i \in [-\text{jitter\_deg}, \text{jitter\_deg}]$) for expressive cutouts and `mode=horizontal` ($0^\circ$) for functional UI pockets.

```text
function layout_anti_grid_cutouts(W, H, fragments, jitter_deg, scale_var, overlap_pct, prev_exit_cuts = []):
  # Stage 1: Oblique Cake-Cut Partition
  cuts = diag_cuts(Omega=[0,1]^2, k=3, entry_cuts=prev_exit_cuts)
  faces = planar_subdivision(Omega, cuts)
  F_main = argmax(faces, key=area)   // mu(F_main) in [0.45, 0.72]

  # Stage 2: Face Capacity & Fragment Placement
  capacities = { f.id: compute_face_capacity(f, W, H) for f in faces }
  placed, max_iou = [], overlap_pct / 100.0
  for frag in fragments:
    scale = pow(scale_var, seeded_uniform(frag.id, -0.5, 0.5))
    theta = deg_to_rad(seeded_uniform(frag.id, -jitter_deg, jitter_deg))
    R_base = omega_rect(0, frag.w / W, 0, frag.h / H)
    t = find_slot_with_bounded_iou(R_base, scale, theta, placed, max_iou)
    placed.append(similarity_transform(R_base, scale, theta, t))

  # Stage 3: G perpendicular P perpendicular T
  G_cuts = cuts
  P_cutouts = clip_media_to_fragments(placed, role="collage")
  T_cutouts = couple_naked_typography(placed, mode="parallel", fill=none, border=none)
  exit_cuts = extract_bottom_boundary_intersections(cuts, v=1.0)
  return { faces, capacities, placed, G_cuts, P_cutouts, T_cutouts, exit_cuts }
```

## Grounded References & Standards
- **Avant-Garde Collage & Anti-Grid Composition**, intentional disruption of orthogonal alignment and uniform typographic hierarchy.
- **Bounding-Box Intersection (IoU) Constraints**, bounded overlap preserving legibility of core anchor glyphs.
