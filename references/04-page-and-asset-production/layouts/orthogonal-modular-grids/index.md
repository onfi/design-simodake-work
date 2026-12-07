# Layout Deep-Dive: Orthogonal & Modular Grids

`@references/04-page-and-asset-production/layouts/orthogonal-modular-grids(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition
```text
function place_masonry(items, col_w, gap, cols):
  heights = [0] * cols
  for item in items:
    c = argmin(heights)
    place(item, x = c * (col_w + gap), y = heights[c], w = col_w)
    heights[c] += item.height + gap
```

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
On the normalized unit canvas $\Omega = [0, 1]^2$ (mapped to physical dimensions via $(X, Y) = (uW, vH)$) with normalized gutters $g_u = g / W$ and $g_v = g / H$, apply the 3-stage pipeline:
1. **Stage 1 — Canvas Partition (`@references/00-aesthetics/canvas-partition-hierarchy`)**: Orthogonal guillotine cuts $\Gamma_{\text{ortho}}$ ($u = u_i, v = v_j$) slice $\Omega$ boundary-to-boundary into dominant modular zone $F_{\text{main}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$) and $k \in [2, 5]$ secondary modular faces $\{F_1, \dots, F_k\}$ aligned to $C$ columns and $R$ rows:
   $$u_x = \frac{1 - (C - 1) g_u}{C}, \quad u_y = \frac{1 - (R - 1) g_v}{R}, \quad R_{c,r} = [x_0, x_1] \times [y_0, y_1] \subset \Omega$$
   with $x_0 = c(u_x + g_u)$, $x_1 = x_0 + c_s u_x + (c_s - 1) g_u$, $y_0 = r(u_y + g_v)$, $y_1 = y_0 + r_s u_y + (r_s - 1) g_v$. Web scroll-overlap ($25\%$) seam continuity holds: $\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$ along column cut lines.
2. **Stage 2 — Face Capacity (`@references/00-aesthetics/face-capacity-and-content-packing`)**: For each modular face $F_i$, `compute_face_capacity(F_i, W, H)` computes $R_{\text{in}}(F_i) \subset F_i^{\text{safe}}$ and assigns content role tiers (`"Paragraph+CTA"`, `"Compact-Label+CTA"`, `"Micro-Badge"`, or `"Edge-Parallel-or-Icon-Only"`).
3. **Stage 3 — $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$ Coupling (`@references/00-aesthetics/geometry-typography-coupling`)**: Hairline grid rules belong to $\mathcal{G}$, media plates clip to $R_{c,r}$ in $\mathcal{P}$, and unboxed typography $T_j \in \mathcal{T}$ ($\operatorname{fill} = \emptyset$, $\operatorname{border} = \emptyset$) defaults to `mode=horizontal` ($0^\circ$) with APCA $|L^c| \ge \text{contrast\_floor}$.

```text
function place_modular_cell(W, H, C, R, g, c, r, cs, rs, prev_exit_cuts=[]):
  part = slice_canvas_like_cake(W, H, cut_generator=ortho_cuts, main_share=0.58, k=3, prev_exit_cuts=prev_exit_cuts)
  g_u, g_v = g / W, g / H
  u_x = (1.0 - g_u * (C - 1)) / C
  u_y = (1.0 - g_v * (R - 1)) / R
  x0, y0 = c * (u_x + g_u), r * (u_y + g_v)
  w_u, h_u = cs * u_x + (cs - 1) * g_u, rs * u_y + (rs - 1) * g_v
  R_cell = rect(x0, y0, w_u, h_u)
  cap = compute_face_capacity(R_cell, W, H)
  T_cell = couple_naked_typography(R_cell, text_run, mode="horizontal", d0=0.018, tau_deg=0.0)
  return { part: part, cell: scale(R_cell, W, H), capacity: cap, T: T_cell }
```

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
- **Jan Tschichold**, *The Form of the Book* (Van de Graaf Canon).
