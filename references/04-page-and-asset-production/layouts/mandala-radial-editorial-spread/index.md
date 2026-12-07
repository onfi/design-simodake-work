# Layout: Mandala Radial Editorial Spread

`@references/04-page-and-asset-production/layouts/mandala-radial-editorial-spread(ring_count=3, radial_sectors=8, core_radius_pct=18)`

## Intent & Definition
Concentric polar-coordinate layout radiating from a central focal emblem through nested rings of headlines, callouts, and illustrations, enforcing rotational symmetry and centripetal visual gravity.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `ring_count` | integer | $2\text{–}5$ | `3` | Number of concentric editorial rings surrounding the central core |
| `radial_sectors` | integer | $4\text{–}16$ | `8` | Angular subdivisions per ring for radial callouts and dividers |
| `core_radius_pct` | percent | $12\text{–}28$ | `18` | Radius of the central focal emblem as a percentage of $\min(W, H)$ |

## Formula & Procedural Algorithm
On the normalized unit canvas $\Omega = [0, 1]^2$ with center $\mathbf{c} = (0.5, 0.5)$ and physical mapping $(X, Y) = (uW, vH)$, apply the 3-stage pipeline:
1. **Stage 1 — Canvas Partition (`@references/00-aesthetics/canvas-partition-hierarchy`)**: Polar cuts $\Gamma_{\text{polar}}$ combine concentric circles $\rho_k = \rho_0 + k\Delta\rho$ ($\rho_0 = \frac{\text{core\_radius\_pct}}{100}\frac{\min(W, H)}{\max(W, H)}$, $\rho_{\max} = 0.46$) with $k \in [2, 5]$ primary radial sector cuts (or $N_{\text{sectors}}$ subdivisions at $\theta_j = \frac{2\pi j}{N_{\text{sectors}}}$) from $\mathbf{c}$ to $\partial\Omega$, slicing $\Omega$ into dominant focal zone $F_{\text{main}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$) and secondary annular sectors $\{F_1, \dots, F_k\}$:
   $$\mathbf{p}_{k,j} = \mathbf{c} + \rho_k (\cos\theta_j, \sin\theta_j), \qquad \mu(D_0) = \pi\rho_0^2, \qquad \mu(P_{k,j}) = \frac{\pi(\rho_k^2 - \rho_{k-1}^2)}{N_{\text{sectors}}}$$
   Web scroll-overlap ($25\%$) seam continuity holds: $\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$ with $\mathbf{t}_n(u_{\text{exit}}, 1) = \mathbf{t}_{n+1}(u_{\text{exit}}, 0)$.
2. **Stage 2 — Face Capacity (`@references/00-aesthetics/face-capacity-and-content-packing`)**: For each curved/annular face $F_i \in \{F_{\text{main}}, F_1, \dots, F_k\}$, `compute_face_capacity(F_i, W, H)` computes $R_{\text{in}}(F_i) \subset F_i^{\text{safe}}$ and constrains narrow flanks to `"Micro-Badge"` or `"Edge-Parallel-or-Icon-Only"`.
3. **Stage 3 — $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$ Coupling (`@references/00-aesthetics/geometry-typography-coupling`)**: Rings and radial rays reside in $\mathcal{G}$, central/sector imagery is clipped to $D_0$ or $P_{k,j}$ in $\mathcal{P}$, and unboxed typography $T_j \in \mathcal{T}$ ($\operatorname{fill} = \emptyset$, $\operatorname{border} = \emptyset$) uses `mode=radial` or `edge_lerp` for spoke callouts and `mode=horizontal` ($0^\circ$) for functional UI/body pockets, with APCA $|L^c| \ge 75$.

```text
function layout_mandala_spread(W, H, ring_count, radial_sectors, core_radius_pct, prev_exit_cuts=[]):
  part = slice_canvas_like_cake(W, H, cut_generator=polar_cuts, main_share=0.52, k=min(5, max(2, radial_sectors // 2)), prev_exit_cuts=prev_exit_cuts)
  caps = { f: compute_face_capacity(f, W, H) for f in [part.F_main] + part.F_subs }
  c = (0.5, 0.5)
  rho_0 = (core_radius_pct / 100.0) * (min(W, H) / max(W, H))
  d_rho = (0.46 - rho_0) / ring_count
  nodes = [couple_naked_typography(circle_arc(c, rho_0), core_label, mode="horizontal")]
  for k in range(1, ring_count + 1):
    rho_k = rho_0 + k * d_rho
    for j in range(radial_sectors):
      theta = (2.0 * PI * j) / radial_sectors
      p = (c[0] + rho_k * cos(theta), c[1] + rho_k * sin(theta))
      nodes.append(couple_naked_typography(ray(c, theta), sector_label, mode="radial", d0=0.018))
  return { part: part, capacities: caps, nodes: nodes }
```

## Grounded References & Standards
- **Concentric Polar Grid Geometry**, centripetal focal hierarchy and rotational symmetry across editorial spreads.
- **Polar-to-Cartesian Coordinate Mapping**, uniform angular sectoring around a central anchor.
