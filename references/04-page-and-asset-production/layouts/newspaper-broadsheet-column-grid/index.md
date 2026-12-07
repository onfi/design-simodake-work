# Layout: Newspaper Broadsheet Column Grid

`@references/04-page-and-asset-production/layouts/newspaper-broadsheet-column-grid(cols=6, masthead_ratio=0.12, gutter=16px, rule_weight=1px)`

## Intent & Definition
Front-page broadsheet structure: a full-width masthead band closed by horizontal rules, above a set of equal ruled text columns across which headlines and pictures span whole numbers of columns. Hierarchy comes from headline size and column span, not from one dominant face.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cols` | integer | $4\text{–}8$ | `6` | Number of equal text columns below the masthead (reflows to $1\text{–}2$ on narrow portrait screens) |
| `masthead_ratio` | ratio | $0.08\text{–}0.18$ | `0.12` | Height of the masthead and dateline band relative to the first frame |
| `gutter` | length | $10\text{–}24\text{px}$ | `16px` | Gutter between columns, carrying the vertical column rule on its centre line |
| `rule_weight` | length | $0.5\text{–}2\text{px}$ | `1px` | Stroke weight of column rules and story cut-off rules |

## Formula & Procedural Algorithm
On $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH)$) with masthead ratio $m$, column count $C$, and normalized gutter $g_u = g / W$, apply the 3-stage pipeline:
1. **Stage 1 — Canvas Partition (`@references/00-aesthetics/canvas-partition-hierarchy`)**: Orthogonal cuts $\Gamma_{\text{ortho}}$ under `partition_mode=modular`. One horizontal cut $v = m$ separates the masthead band $R_{\text{mast}} = [0, 1] \times [0, m]$; vertical cuts at the gutter centres divide the body into $C$ equal columns:
   $$w_c = \frac{1 - (C - 1) g_u}{C}, \qquad R_{\text{col}, c} = [c(w_c + g_u),\, c(w_c + g_u) + w_c] \times [m, 1], \quad c \in [0, C - 1]$$
   A story $s$ spanning $n_s$ columns from column $c_s$ over the vertical interval $[y_s, y_s + h_s]$ occupies $R_s = [c_s(w_c + g_u),\, (c_s + n_s)(w_c + g_u) - g_u] \times [y_s, y_s + h_s]$, and its horizontal cut-off rule ends on the column rules that bound it (`T-stop` junction). Column cuts run to $v = 1$, so the Web scroll-overlap ($25\%$) seam continuity $\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$ holds along every column rule.
2. **Stage 2 — Face Capacity (`@references/00-aesthetics/face-capacity-and-content-packing`)**: `compute_face_capacity(R_s, W, H)` gives each story block its line and character budget; the headline size tier follows the span $n_s$ (widest span carries the largest headline), single-column stories receive `"Paragraph+CTA"`, and briefs receive `"Compact-Label+CTA"`.
3. **Stage 3 — $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$ Coupling (`@references/00-aesthetics/geometry-typography-coupling`)**: Column rules and cut-off rules reside in $\mathcal{G}$, pictures clip to whole-column spans in $\mathcal{P}$, and unboxed headlines, drop caps, and body text $T_j \in \mathcal{T}$ ($\operatorname{fill} = \emptyset$, $\operatorname{border} = \emptyset$) use `mode=horizontal` ($0^\circ$) with APCA $|L^c| \ge 75$.

```text
function layout_broadsheet(stories, W, H, cols, masthead_ratio, g, prev_exit_cuts=[]):
  C = cols if W / H >= 0.85 else min(cols, 2)
  part = slice_canvas_like_cake(W, H, cut_generator=ortho_cuts, k=C, prev_exit_cuts=prev_exit_cuts, partition_mode="modular")
  g_u = g / W
  w_c = (1.0 - g_u * (C - 1)) / C
  R_mast = rect(0.0, 0.0, 1.0, masthead_ratio)
  y_tracks = [masthead_ratio] * C
  placed = []
  for s in sort_by_rank(stories):                       // lead story first; it takes the widest span
    n = min(s.span, C)
    c0 = argmin_window(y_tracks, width=n)                // leftmost run of n columns with the lowest top edge
    y0 = max(y_tracks[c0 : c0 + n])
    R_s = rect(c0 * (w_c + g_u), y0, n * (w_c + g_u) - g_u, s.height)
    cap = compute_face_capacity(R_s, W, H)
    T_s = couple_naked_typography(R_s, s.headline, mode="horizontal", d0=0.018, tau_deg=0.0)
    placed.append({ rect: scale(R_s, W, H), span: n, capacity: cap, T: T_s })
    for c in c0 .. c0 + n - 1: y_tracks[c] = y0 + s.height
  return { part: part, masthead: scale(R_mast, W, H), placed: placed }
```

## Grounded References & Standards
- **W3C CSS Multi-column Layout Module Level 1**, column count, column gap, column rule, and column span.
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design* (column fields and whole-column picture spans).
