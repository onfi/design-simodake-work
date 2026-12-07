# Layout Deep-Dive: Temporal & Scan-Path

`@references/04-page-and-asset-production/layouts/temporal-and-scan-path(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
On the normalized viewport canvas $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH_{\text{vp}})$), apply the 3-stage pipeline:
1. **Stage 1 — Canvas Partition (`@references/00-aesthetics/canvas-partition-hierarchy`)**: Orthogonal cuts $\Gamma_{\text{ortho}} = \{v = 0.22,\; v = 0.42,\; u = 0.28,\; u = 0.65\}$ slice $\Omega$ boundary-to-boundary into dominant primary content/viewport field $F_{\text{main}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$) and $k = 3 \in [2, 5]$ F-shaped scan-path priority faces:
   $$R_{\text{scan},1} = [0, 1] \times [0, 0.22], \quad R_{\text{scan},2} = [0, 0.65] \times [0.22, 0.42], \quad R_{\text{stem}} = [0, 0.28] \times [0.42, 1]$$
   Along the temporal axis, normalized scroll progress $t = \text{clamp}\!\left(\frac{y_{\text{scroll}} - y_{\text{start}}}{y_{\text{end}} - y_{\text{start}}},\; 0,\; 1\right)$ selects $i_{\text{active}} = \min(N - 1,\; \lfloor t \cdot N \rfloor)$. Web scroll-overlap ($25\%$) seam continuity holds: $\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$ along the vertical stem cut $u = 0.28$.
2. **Stage 2 — Face Capacity (`@references/00-aesthetics/face-capacity-and-content-packing`)**: For $F_{\text{main}}$ and $\{R_{\text{scan},1}, R_{\text{scan},2}, R_{\text{stem}}\}$, `compute_face_capacity(F_i, W, H_vp)` computes $R_{\text{in}}(F_i) \subset F_i^{\text{safe}}$ and bounds copy/CTA tiers (`"Paragraph+CTA"`, `"Compact-Label+CTA"`, `"Micro-Badge"`).
3. **Stage 3 — $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$ Coupling (`@references/00-aesthetics/geometry-typography-coupling`)**: Scan-path guide rules belong to $\mathcal{G}$, temporal media plates clip to $F_{\text{main}}$ in $\mathcal{P}$, and unboxed typography $T_j \in \mathcal{T}$ ($\operatorname{fill} = \emptyset$, $\operatorname{border} = \emptyset$) uses `mode=horizontal` ($0^\circ$) with APCA $|L^c| \ge \text{contrast\_floor}$.

```text
function update_scrollytelling(W, H_vp, scroll_y, start_y, end_y, steps, prev_exit_cuts=[]):
  part = slice_canvas_like_cake(W, H_vp, cut_generator=ortho_cuts, main_share=0.54, k=3, prev_exit_cuts=prev_exit_cuts)
  R_scan1 = rect(0.0, 0.00, 1.00, 0.22)
  R_scan2 = rect(0.0, 0.22, 0.65, 0.20)
  R_stem  = rect(0.0, 0.42, 0.28, 0.58)
  caps = { f: compute_face_capacity(f, W, H_vp) for f in [part.F_main, R_scan1, R_scan2, R_stem] }
  t = clamp((scroll_y - start_y) / (end_y - start_y), 0.0, 1.0)
  active_idx = min(len(steps) - 1, floor(t * len(steps)))
  T_scan = couple_naked_typography(R_scan1, steps[active_idx].headline, mode="horizontal", d0=0.018, tau_deg=0.0)
  return { part: part, step: steps[active_idx], regions: [scale(R, W, H_vp) for R in (R_scan1, R_scan2, R_stem)], capacities: caps, T: T_scan }
```

## Grounded References & Standards
- **Nielsen Norman Group (NN/g)**, *F-Shaped Pattern of Reading on the Web*.
- **W3C**, *CSS Media Queries Level 5* (`prefers-reduced-motion` for scrollytelling).
