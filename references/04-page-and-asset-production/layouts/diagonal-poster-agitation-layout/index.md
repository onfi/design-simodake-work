# Layout: Diagonal Poster Agitation

`@references/04-page-and-asset-production/layouts/diagonal-poster-agitation-layout(split_top=0.70, split_bot=0.32, wedge_tip_x=0.69, wedge_tip_y=0.54)`

## Intent & Definition
Deterministic 5-step constructive algorithm partitioning $\Omega = [0, 1]^2$ into opposing light/dark fields, a focal disc, a piercing triangular wedge, a monochrome photomontage cutout, and unboxed typography bound by slot-specific edge normals and collision-free $0^\circ$ functional pockets.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `split_top` | normalized $u$ | $0.58\text{–}0.80$ | `0.70` | Top $x$-intercept of the diagonal light/dark field divider |
| `split_bot` | normalized $u$ | $0.22\text{–}0.45$ | `0.32` | Bottom $x$-intercept of the diagonal light/dark field divider |
| `wedge_tip_x` | normalized $u$ | $0.60\text{–}0.78$ | `0.69` | $x$-coordinate of the piercing wedge apex inside the focal disc |
| `wedge_tip_y` | normalized $v$ | $0.45\text{–}0.62$ | `0.54` | $y$-coordinate of the piercing wedge apex inside the focal disc |

## Formula & Procedural Algorithm
1. **Stage 1 — Cake-Cut Canvas Partition** (`@references/00-aesthetics/canvas-partition-hierarchy`): On $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$, oblique & wedge cuts $\Gamma_{\text{diag}}$ slice $\Omega$ via boundary-to-boundary diagonal chord $L_{\text{split}}$ from $(u_{\text{top}}, 0)$ to $(u_{\text{bot}}, 1)$ ($\Omega = R_{\text{light}} \sqcup R_{\text{dark}}$), focal disc $C_1(\mathbf{c}, R)$ ($\mathbf{c}=(0.71, 0.54), R=0.25$ in $R_{\text{dark}}$), and piercing wedge $P_{\text{w}} = \operatorname{conv}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_{\text{tip}}\}$ ($\mathbf{v}_1=(0.26, 0.18), \mathbf{v}_2=(0.13, 0.45), \mathbf{v}_{\text{tip}}=(x_{\text{tip}}, y_{\text{tip}}) \in C_1$). This yields dominant face $F_{\text{main}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$) and $k \in [2, 5]$ subordinate faces $\{F_1, \dots, F_k\}$. Across scroll frames $\Omega_n, \Omega_{n+1}$, the $25\%$ overlap preserves $L_{\text{split}}$ seam continuity:
   $$\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$$
2. **Stage 2 — Face Capacity & Content Packing** (`@references/00-aesthetics/face-capacity-and-content-packing`): `compute_face_capacity(F_i)` locates the maximal inscribed axis-aligned rectangle $R_{\text{in}}$ in $R_{\text{light}}$ ($v > 0.65$) or $R_{\text{dark}}$ ($u > 0.72, v > 0.72$) as `Paragraph+CTA` for functional UI ($0^\circ$, clearance $\ge 0.03$), while wedge/disc flanks receive `Compact-Label+CTA` or `Edge-Parallel-or-Icon-Only`.
3. **Stage 3 — Geometry–Typography–Media Coupling** (`@references/00-aesthetics/geometry-typography-coupling`): Decouple $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$: $\mathcal{G}$ renders $L_{\text{split}}, C_1, P_{\text{w}}$; $\mathcal{P}$ clips monochrome photomontage $\mathcal{P}_1$ to $R_{\text{dark}} \cap (C_1 \cup P_{\text{w}})$; $\mathcal{T}$ places unboxed typography (`fill=none, border=none`, APCA $L_c \ge 75$):
   - $T_1, T_2$: `mode=parallel` along wedge edges $\mathbf{v}_1\mathbf{v}_{\text{tip}}$ ($d_0 = +0.04$) and $\mathbf{v}_2\mathbf{v}_{\text{tip}}$ ($d_0 = -0.04$).
   - $T_3$: inside $C_1$ at $\mathbf{c} + (0, 0.45R)$ at counter-angle $-10^\circ$.
   - $T_{\text{ui}}$: `mode=horizontal` ($0^\circ$) inside the functional pocket $R_{\text{in}}$.

```text
function build_constructivist_layout(W, H, u_top=0.70, u_bot=0.32, tip=(0.69, 0.54), prev_exit_cuts = []):
  # Stage 1: Oblique & Wedge Cake-Cut Partition
  R_light, R_dark = partition_canvas_by_line((u_top, 0), (u_bot, 1), entry_cuts=prev_exit_cuts)
  C1 = circle(center=(0.71, 0.54), radius=0.25, fill="paper")
  v1, v2 = (0.26, 0.18), (0.13, 0.45)
  P_wedge = polygon([v1, v2, tip], fill="signal_red")
  faces = planar_subdivision(Omega=[0,1]^2, cuts=[L_split, C1, P_wedge])
  F_main = argmax(faces, key=area)   // mu(F_main) in [0.45, 0.72]

  # Stage 2: Face Capacity & Functional Pocket Extraction
  capacities = { f.id: compute_face_capacity(f, W, H) for f in faces }
  ui_pocket = max_empty_rect(R_light, min_v=0.68)

  # Stage 3: G perpendicular P perpendicular T
  G_geom = [L_split, C1, P_wedge]
  P_photo = clip_monochrome_photo(region=intersect(R_dark, union(C1, P_wedge)), contrast="high")
  T1 = couple_naked_typography((v1, tip), mode="parallel", d0=+0.04, fill=none, border=none)
  T2 = couple_naked_typography((v2, tip), mode="parallel", d0=-0.04, fill=none, border=none)
  T3 = couple_naked_typography(C1, pos=(0.71, 0.54 + 0.11), angle=-10deg, fill=none, border=none)
  T_ui = couple_naked_typography(ui_pocket, mode="horizontal", clearance=0.03, fill=none, border=none)
  exit_cuts = extract_bottom_boundary_intersections([L_split], v=1.0)
  return { faces, capacities, G_geom, P_photo, T_layers: [T1, T2, T3, T_ui], exit_cuts }
```

## Grounded References & Standards
- **Dynamic Symmetry & Oblique Grid Geometry**, acute-angle visual tension and directional scan-path vectors.
- **WCAG 2.2 (SC 1.4.3 / 1.4.11)**, minimum contrast thresholds for overlapping rotated typographic beams and graphic wedges.
