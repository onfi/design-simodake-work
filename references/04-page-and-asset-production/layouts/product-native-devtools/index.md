# Layout Deep-Dive: Product-Native & Developer Tools

`@references/04-page-and-asset-production/layouts/product-native-devtools(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
On the normalized unit canvas $\Omega = [0, 1]^2$ (mapped to physical dimensions via $(X, Y) = (uW, vH)$) with golden-ratio split $r = 0.618$ and normalized gutters $g_u = g / W$, $g_v = g / H$, apply the 3-stage pipeline:
1. **Stage 1 — Canvas Partition (`@references/00-aesthetics/canvas-partition-hierarchy`)**: Orthogonal cuts $\Gamma_{\text{ortho}}$ slice $\Omega$ boundary-to-boundary into dominant primary pane $F_{\text{main}}$ ($\mu(F_{\text{main}}) = 0.618(1 - g_u) \in [0.45, 0.72]$ on desktop) and $k \in [2, 5]$ secondary panes (e.g., inspector/console/toolbar faces):
   - For $W \ge 768\text{px}$ (horizontal split at $u = r(1 - g_u)$):
     $$F_{\text{main}} = [0,\; r(1 - g_u)] \times [0, 1], \quad R_{\text{secondary}} = [r(1 - g_u) + g_u,\; 1] \times [0, 1]$$
   - For $W < 768\text{px}$ (vertical stack at $v = \frac{1 - g_v}{2}$):
     $$R_{\text{primary}} = [0, 1] \times \left[0,\; \frac{1 - g_v}{2}\right], \quad R_{\text{secondary}} = [0, 1] \times \left[\frac{1 + g_v}{2},\; 1\right]$$
   Web scroll-overlap ($25\%$) seam continuity holds: $\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$ along persistent vertical pane cuts.
2. **Stage 2 — Face Capacity (`@references/00-aesthetics/face-capacity-and-content-packing`)**: For each sliced pane $F_i \in \{F_{\text{main}}, F_1, \dots, F_k\}$, `compute_face_capacity(F_i, W, H)` computes $R_{\text{in}}(F_i) \subset F_i^{\text{safe}}$ and assigns role tiers (`"Paragraph+CTA"`, `"Compact-Label+CTA"`, `"Micro-Badge"`, or `"Edge-Parallel-or-Icon-Only"`).
3. **Stage 3 — $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$ Coupling (`@references/00-aesthetics/geometry-typography-coupling`)**: Pane dividers and hairline rules reside in $\mathcal{G}$, embedded previews/graphs clip to $F_i$ in $\mathcal{P}$, and unboxed code/UI typography $T_j \in \mathcal{T}$ ($\operatorname{fill} = \emptyset$, $\operatorname{border} = \emptyset$) uses `mode=horizontal` ($0^\circ$) with APCA $|L^c| \ge \text{contrast\_floor}$.

```text
function layout_split_screen(W, H, ratio=0.618, gap=32, k=2, prev_exit_cuts=[]):
  part = slice_canvas_like_cake(W, H, cut_generator=ortho_cuts, main_share=ratio, k=k, prev_exit_cuts=prev_exit_cuts)
  if W < 768:
    g_v = gap / H
    R_pri = rect(0.0, 0.0, 1.0, 0.5 * (1.0 - g_v))
    R_sec = rect(0.0, 0.5 * (1.0 + g_v), 1.0, 0.5 * (1.0 - g_v))
  else:
    g_u = gap / W
    w1, w2 = ratio * (1.0 - g_u), (1.0 - ratio) * (1.0 - g_u)
    R_pri = rect(0.0, 0.0, w1, 1.0)
    R_sec = rect(w1 + g_u, 0.0, w2, 1.0)
  caps = { f: compute_face_capacity(f, W, H) for f in [R_pri, R_sec] }
  T_pri = couple_naked_typography(R_pri, primary_ui, mode="horizontal", d0=0.018, tau_deg=0.0)
  return { part: part, panes: (scale(R_pri, W, H), scale(R_sec, W, H)), capacities: caps, T: T_pri }
```

## Grounded References & Standards
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (tabular numerals & proportion).
- **Jakob Nielsen**, *Jakob's Law* (developer-native mental models).
