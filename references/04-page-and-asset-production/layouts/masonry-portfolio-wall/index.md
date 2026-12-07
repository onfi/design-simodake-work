# Layout: Masonry Portfolio Wall

`@references/04-page-and-asset-production/layouts/masonry-portfolio-wall(cols=3, gap=20px, min_col_w=280px)`

## Intent & Definition
Variable-height multi-column wall packing heterogeneous aspect-ratio artworks into the shortest available column to eliminate vertical whitespace gaps.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cols` | integer | $2\text{–}5$ | `3` | Number of vertical masonry tracks |
| `gap` | length | $12\text{–}32\text{px}$ | `20px` | Uniform horizontal and vertical gutter |
| `min_col_w` | length | $240\text{–}360\text{px}$ | `280px` | Minimum column width before responsive reflow |

## Formula & Procedural Algorithm
On the normalized unit canvas $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH)$) with horizontal gutter $g_u = g / W$, vertical gutter $g_v = g / H$, and canvas aspect $\alpha = W / H$, apply the 3-stage pipeline:
1. **Stage 1 — Canvas Partition (`@references/00-aesthetics/canvas-partition-hierarchy`)**: Orthogonal cuts $\Gamma_{\text{ortho}}$ ($u = c(w_c + g_u)$ and staggered horizontal cuts $v = y[c]$) slice $\Omega$ boundary-to-boundary into dominant focal cell/cluster $F_{\text{main}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$) and $k \in [2, 5]$ secondary masonry faces per viewport frame:
   $$C = \max\left(1, \left\lfloor \frac{W + g}{W_{\min} + g} \right\rfloor\right), \quad w_c = \frac{1 - (C - 1) g_u}{C}, \quad c^* = \arg\min_{c \in [0, C-1]} y[c]$$
   Each item $i$ with intrinsic aspect ratio $a_i$ occupies $R_i = [x_i, x_i + w_c] \times [y_i, y_i + h_i] \subset \Omega$ with $x_i = c^*(w_c + g_u)$ and $h_i = \frac{w_c \cdot \alpha}{a_i}$. Web scroll-overlap ($25\%$) seam continuity holds: $\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$ along the vertical track cuts $u = c(w_c + g_u)$.
2. **Stage 2 — Face Capacity (`@references/00-aesthetics/face-capacity-and-content-packing`)**: For each masonry cell $F_i$, `compute_face_capacity(F_i, W, H)` derives $R_{\text{in}}(F_i) \subset F_i^{\text{safe}}$ and assigns caption/CTA tiers (`"Paragraph+CTA"`, `"Compact-Label+CTA"`, `"Micro-Badge"`, or `"Edge-Parallel-or-Icon-Only"`).
3. **Stage 3 — $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$ Coupling (`@references/00-aesthetics/geometry-typography-coupling`)**: Track dividers reside in $\mathcal{G}$, portfolio media is clipped cleanly to $R_i$ in $\mathcal{P}$, and unboxed captions/titles $T_j \in \mathcal{T}$ ($\operatorname{fill} = \emptyset$, $\operatorname{border} = \emptyset$) use `mode=horizontal` ($0^\circ$) with APCA $|L^c| \ge 75$.

```text
function pack_masonry(items, W, H, min_col_w, g, prev_exit_cuts=[]):
  part = slice_canvas_like_cake(W, H, cut_generator=ortho_cuts, main_share=0.52, k=3, prev_exit_cuts=prev_exit_cuts)
  C = max(1, floor((W + g) / (min_col_w + g)))
  g_u, g_v = g / W, g / H
  w_c = (1.0 - g_u * (C - 1)) / C
  y_tracks = [0.0] * C
  placed = []
  for item in items:
    c = argmin(y_tracks)
    x_i = c * (w_c + g_u)
    h_i = (w_c * W) / (item.aspect * H)
    R_i = rect(x_i, y_tracks[c], w_c, h_i)
    cap = compute_face_capacity(R_i, W, H)
    T_cap = couple_naked_typography(R_i, item.caption, mode="horizontal", d0=0.018, tau_deg=0.0)
    placed.append({ rect: scale(R_i, W, H), capacity: cap, T: T_cap })
    y_tracks[c] += h_i + g_v
  return { part: part, placed: placed }
```

## Grounded References & Standards
- **W3C CSS Grid Layout Level 3**, Masonry Layout Specification.
- **Donald Knuth**, *The Art of Computer Programming* (Greedy Bin Packing).
