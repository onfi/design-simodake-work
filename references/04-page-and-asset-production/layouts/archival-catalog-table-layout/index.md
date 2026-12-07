# Layout: Archival Catalog Table Layout

`@references/04-page-and-asset-production/layouts/archival-catalog-table-layout(row_h=44px, header_sticky=true, mono_cols=true)`

## Intent & Definition
High-density, monospace-aligned tabular catalog for datasets, archives, or financial ledgers with sticky column headers, sortable keys, and tabular-numeral alignment.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `row_h` | length | $36\text{–}56\text{px}$ | `44px` | Compact row height for high information density |
| `header_sticky` | boolean | `true` | `false` | `true` | Pins column headers during vertical scroll |
| `mono_cols` | boolean | `true` | `false` | `true` | Enforces tabular-nums for numeric columns |

## Formula & Procedural Algorithm
1. **Stage 1 — Cake-Cut Canvas Partition** (`@references/00-aesthetics/canvas-partition-hierarchy`): On $\Omega = [0, 1]^2$ with $(X, Y) = (uW_{\text{table}}, vH_{\text{vp}})$, let $h_0 = H_{\text{header}} / H_{\text{vp}}$ and $\Delta y = H_{\text{row}} / H_{\text{vp}}$. Orthogonal boundary-to-boundary cuts $\Gamma_{\text{ortho}} = \{v = h_0,\, v = 1 - f_0,\, u = u_1\}$ slice $\Omega$ into the dominant table-body face $F_{\text{main}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$) and $k \in [2, 5]$ subordinate faces (sticky header $F_1 = [0,1]\times[0,h_0]$, index/filter rail $F_2$, footer/pagination bar $F_3$). Inside $F_{\text{main}}$, column cuts $u = x_j$ ($x_j - x_{j-1} = W_{\text{col}, j}/W_{\text{table}}$) and row cuts $v = h_0 + i\,\Delta y$ form cell regions $R_{i,j} = [x_{j-1}, x_j] \times [h_0 + i\,\Delta y,\, h_0 + (i+1)\Delta y]$ with $\text{rows\_visible} = \lfloor (1 - h_0 - f_0) / \Delta y \rfloor$. Across consecutive scroll frames $\Omega_n, \Omega_{n+1}$, the $25\%$ vertical overlap preserves column-cut seam continuity:
   $$\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$$
2. **Stage 2 — Face Capacity & Content Packing** (`@references/00-aesthetics/face-capacity-and-content-packing`): `compute_face_capacity(F_i)` evaluates each face's maximal inscribed rectangle $R_{\text{in}}(F_i)$: $F_{\text{main}}$ receives `Paragraph+CTA` / dense tabular cell capacity, $F_1$ receives `Compact-Label+CTA` (sortable column headers), and $F_2, F_3$ receive `Compact-Label+CTA` or `Micro-Badge` (record counts, keys).
3. **Stage 3 — Geometry–Typography Coupling** (`@references/00-aesthetics/geometry-typography-coupling`): Strictly decouple $\mathcal{G} \perp \mathcal{T}$ (and optional $\mathcal{P}$ for thumbnail cells). $\mathcal{G}$ renders all orthogonal cut rules ($u = x_j$, $v = h_0 + i\,\Delta y$); $\mathcal{T}$ places unboxed monospace tabular-numeral text (`fill=none, border=none`, `mode=horizontal`, $0^\circ$) offset by $d_0$ inside each cell.

```text
function layout_archival_table(W_table, H_vp, row_h, header_h, col_widths, prev_exit_cuts = []):
  # Stage 1: Orthogonal Cake-Cut Partition
  h0 = header_h / H_vp
  dy = row_h / H_vp
  cuts = ortho_cuts(Omega=[0,1]^2, h_cuts=[h0, 0.90], v_cuts=[0.18], entry_cuts=prev_exit_cuts)
  faces = planar_subdivision(Omega, cuts)
  F_main = argmax(faces, key=area)   // mu(F_main) in [0.45, 0.72]
  visible_rows = floor((0.90 - h0) / dy)
  x_edges = prefix_sums(col_widths) / sum(col_widths)

  # Stage 2: Face Capacity & Role Assignment
  capacities = { f.id: compute_face_capacity(f, W_table, H_vp) for f in faces }

  # Stage 3: G perpendicular T (unboxed horizontal monospace typography)
  G_rules = [cuts, column_dividers(x_edges), row_dividers(h0, dy, visible_rows)]
  T_cells = couple_naked_typography(G_rules, mode="horizontal", fill=none, border=none)
  exit_cuts = extract_bottom_boundary_intersections(cuts, v=1.0)
  return { faces, capacities, visible_rows, x_edges, G_rules, T_cells, exit_cuts }
```

## Grounded References & Standards
- **Edward Tufte (1990)**, *Envisioning Information* (Micro/Macro Readings & Tables).
- **W3C ARIA Grid Pattern**, Sortable Column Headers & Keyboard Navigation.
