# Layout: Surrealist One-Point Perspective Stage

`@references/04-page-and-asset-production/layouts/surrealist-one-point-perspective-stage(vanish_x_pct=50, horizon_y_pct=38, fov_scale=1.00)`

## Intent & Definition
Deep architectural stage layout converging floor planes, colonnades, or horizon grids toward a single vanishing point $(v_x, v_y)$, placing foreground UI or editorial elements on an illusory $z$-depth plane against an expansive sky or void.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `vanish_x_pct` | percent | $25\text{–}75$ | `50` | Horizontal position of the vanishing point across canvas width |
| `horizon_y_pct` | percent | $28\text{–}55$ | `38` | Vertical elevation of the horizon line from the top edge |
| `fov_scale` | ratio | $0.60\text{–}1.40$ | `1.00` | Focal-length multiplier controlling perspective convergence steepness |

## Formula & Procedural Algorithm
On the normalized unit canvas $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH)$), let the vanishing point be $\mathbf{v} = (v_u, v_v) = (\text{vanish\_x\_pct} / 100,\; \text{horizon\_y\_pct} / 100) \in \Omega$ with normalized focal scale $f_v = \text{fov\_scale}$. Apply the 3-stage pipeline:
1. **Stage 1 — Canvas Partition (`@references/00-aesthetics/canvas-partition-hierarchy`)**: Horizon cut $v = v_v$ combined with oblique perspective rays $\Gamma_{\text{diag}}$ radiating from $\mathbf{v}$ to $\partial\Omega$ slices $\Omega$ boundary-to-boundary into dominant ground/sky stage $F_{\text{main}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$, e.g. $R_{\text{ground}} = [0,1]\times[v_v, 1]$ with $1 - v_v = 0.62$) and $k \in [2, 5]$ receding perspective wedges $\{F_1, \dots, F_k\}$. An element at depth $z > 0$ with anchor $\mathbf{p} \in \Omega$ projects by central similarity $\lambda(z) = f_v / z$:
   $$\mathbf{p}_s = \mathbf{v} + \lambda(z)(\mathbf{p} - \mathbf{v}), \qquad P_{\text{tile}} = \operatorname{conv}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4\} \subset R_{\text{ground}}$$
   Web scroll-overlap ($25\%$) seam continuity holds: $\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$ with matching ray tangents $\mathbf{t}_n(u_{\text{exit}}, 1) = \mathbf{t}_{n+1}(u_{\text{exit}}, 0)$.
2. **Stage 2 — Face Capacity (`@references/00-aesthetics/face-capacity-and-content-packing`)**: For $R_{\text{sky}}$ and each foreshortened wedge $F_i \subset R_{\text{ground}}$, `compute_face_capacity(F_i, W, H)` computes $R_{\text{in}}(F_i) \subset F_i^{\text{safe}}$ so distant narrow wedges hold only `"Micro-Badge"` / `"Edge-Parallel-or-Icon-Only"`.
3. **Stage 3 — $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$ Coupling (`@references/00-aesthetics/geometry-typography-coupling`)**: Horizon line and converging floor/colonnade lines reside in $\mathcal{G}$, architectural/sky plates clip to $R_{\text{sky}}$ or $P_{\text{tile}}$ in $\mathcal{P}$, and unboxed typography $T_j \in \mathcal{T}$ ($\operatorname{fill} = \emptyset$, $\operatorname{border} = \emptyset$) uses `mode=horizontal` ($0^\circ$) on foreground $z$-planes and optional `mode=edge_lerp` along receding colonnade rays, with APCA $|L^c| \ge 75$.

```text
function project_perspective_stage(W, H, elements, vanish_x_pct, horizon_y_pct, fov_scale, k=3, prev_exit_cuts=[]):
  v = (vanish_x_pct / 100.0, horizon_y_pct / 100.0)
  part = slice_canvas_like_cake(W, H, cut_generator=diag_cuts, main_share=clamp(1.0 - v[1], 0.45, 0.72), k=k, prev_exit_cuts=prev_exit_cuts)
  R_sky, R_ground = rect(0.0, 0.0, 1.0, v[1]), rect(0.0, v[1], 1.0, 1.0 - v[1])
  caps = { f: compute_face_capacity(f, W, H) for f in [R_sky, R_ground] + part.F_subs }
  projected = []
  for el in sort_back_to_front(elements):
    lam = fov_scale / el.z
    p_s = (v[0] + lam * (el.u - v[0]), v[1] + lam * (el.v - v[1]))
    projected.append(stage_node(el, p_s, px=(p_s[0] * W, p_s[1] * H), scale=lam))
  T_fg = couple_naked_typography(R_sky, headline_text, mode="horizontal", d0=0.018, tau_deg=0.0)
  return { part: part, sky: R_sky, ground: R_ground, v: v, projected: projected, capacities: caps, T: T_fg }
```

## Grounded References & Standards
- **One-Point Linear Perspective Projection**, central vanishing-point convergence and foreshortened depth scaling.
- **Architectural Stage & Horizon Stratification**, separating sky/void upper field from receding ground-plane geometry.
