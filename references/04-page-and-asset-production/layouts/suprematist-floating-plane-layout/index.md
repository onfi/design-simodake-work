# Layout: Suprematist Floating Plane

`@references/04-page-and-asset-production/layouts/suprematist-floating-plane-layout(void_ratio=0.62, plane_count=5, tilt_deg=18)`

## Intent & Definition
Non-objective spatial composition suspending crisp geometric planes (rectangles, bars, circles, crosses) in an asymmetric void with zero-gravity equilibrium, relying on area-weight balance and angular counter-tension rather than an orthogonal grid.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `void_ratio` | ratio | $0.45\text{–}0.80$ | `0.62` | Target proportion of unobstructed negative-space canvas |
| `plane_count` | integer | $3\text{–}9$ | `5` | Number of primary geometric planes in the composition |
| `tilt_deg` | degrees | $-35\text{–}35$ | `18` | Dominant angular inclination of floating rectangular planes |

## Formula & Procedural Algorithm
On the normalized unit canvas $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH)$), apply the 3-stage pipeline:
1. **Stage 1 — Canvas Partition (`@references/00-aesthetics/canvas-partition-hierarchy`)**: Oblique chord cuts $\Gamma_{\text{diag}}$ at inclinations $\theta_i \in \{\text{tilt\_deg}, -0.5 \cdot \text{tilt\_deg}\}$ slice $\Omega$ boundary-to-boundary into dominant negative-space void $F_{\text{main}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$, default `void_ratio=0.62`) and $k \in [2, 5]$ primary planar zones $\{F_1, \dots, F_k\}$. Floating planes $R_i \subset \Omega$ transform via rigid similarity and balance around optical center $(0.50, 0.46)$:
   $$R'_i = \lambda_i \mathbf{R}(\theta_i)(R_i - \mathbf{c}_i) + \mathbf{c}_i + \mathbf{t}_i, \qquad \sum_{i=1}^{n} \mu(R'_i) \le 1 - r_{\text{void}}, \qquad \mathbf{c}_{\text{mass}} = \frac{\sum_{i=1}^{n} \mu(R'_i) \rho_i \mathbf{c}'_i}{\sum_{i=1}^{n} \mu(R'_i) \rho_i} \approx (0.50,\; 0.46)$$
   Web scroll-overlap ($25\%$) seam continuity holds: $\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$ with matching tangents $\mathbf{t}_n(u_{\text{exit}}, 1) = \mathbf{t}_{n+1}(u_{\text{exit}}, 0)$.
2. **Stage 2 — Face Capacity (`@references/00-aesthetics/face-capacity-and-content-packing`)**: For $F_{\text{main}}$ and each tilted planar/wedge face $F_i$, `compute_face_capacity(F_i, W, H)` extracts $R_{\text{in}}(F_i) \subset F_i^{\text{safe}}$ so oblique corners never clip functional copy or controls.
3. **Stage 3 — $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$ Coupling (`@references/00-aesthetics/geometry-typography-coupling`)**: Non-objective rectangles, bars, and circles reside in $\mathcal{G}$, optional cutouts clip to $R'_i$ in $\mathcal{P}$, and unboxed typography $T_j \in \mathcal{T}$ ($\operatorname{fill} = \emptyset$, $\operatorname{border} = \emptyset$) uses `mode=parallel` along dominant tilted edges for expressive headings and `mode=horizontal` ($0^\circ$) in $R_{\text{in}}(F_{\text{main}})$ for body/UI copy, with APCA $|L^c| \ge 75$.

```text
function layout_suprematist_planes(W, H, void_ratio, plane_count, tilt_deg, prev_exit_cuts=[]):
  part = slice_canvas_like_cake(W, H, cut_generator=diag_cuts, main_share=clamp(void_ratio, 0.45, 0.72), k=clamp(plane_count - 1, 2, 5), prev_exit_cuts=prev_exit_cuts)
  target_mu = 1.0 - void_ratio
  planes = distribute_normalized_rects(target_mu, plane_count)
  for i in range(plane_count):
    theta = deg_to_rad(tilt_deg if i % 2 == 0 else -0.5 * tilt_deg)
    planes[i] = rotate_around_centroid(planes[i], theta)
  shift_to_optical_center(planes, target_c=(0.50, 0.46))
  caps = { f: compute_face_capacity(f, W, H) for f in [part.F_main] + planes }
  T_edge = couple_naked_typography(planes[0], display_title, mode="parallel", d0=0.018, tau_deg=0.0)
  T_ui   = couple_naked_typography(part.F_main, body_copy, mode="horizontal", d0=0.018, tau_deg=0.0)
  return { part: part, planes: [scale(P, W, H) for P in planes], capacities: caps, T: [T_edge, T_ui] }
```

## Grounded References & Standards
- **Non-Objective Planar Equilibrium**, first-moment area-density balancing across asymmetric negative space.
- **Optical Center Calibration**, vertical offset ($0.46 H$) compensating for human visual-gravity bias.
