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
On the normalized canvas $\Omega = [0, 1]^2$ mapped via $(X, Y) = (uW_{\text{table}}, vH_{\text{vp}})$, let $h_0 = H_{\text{header}} / H_{\text{vp}}$ and $\Delta y = H_{\text{row}} / H_{\text{vp}}$. The sticky header and table cells partition $\Omega$ as:
$$R_{\text{header}} = [0, 1] \times [0, h_0] \subset \Omega, \quad R_{i,j} = [x_{j-1}, x_j] \times [h_0 + i\,\Delta y,\, h_0 + (i+1)\Delta y] \subset \Omega$$
where $x_j - x_{j-1} = W_{\text{col}, j} / W_{\text{table}}$, $\mu(R_{i,j}) = (x_j - x_{j-1})\Delta y$, and $\text{rows\_visible} = \lfloor (1 - h_0) / \Delta y \rfloor$.

```text
function layout_archival_table(H_vp, row_h, header_h, col_widths):
  total_w = sum(col_widths)
  h0 = header_h / H_vp
  dy = row_h / H_vp
  visible_rows = floor((1 - h0) / dy)
  # Normalized Omega = [0, 1]^2 cell regions R_{i,j}
  x_edges = prefix_sums(col_widths) / total_w
  return (total_w, visible_rows, h0, dy, x_edges)
```

## Grounded References & Standards
- **Edward Tufte (1990)**, *Envisioning Information* (Micro/Macro Readings & Tables).
- **W3C ARIA Grid Pattern**, Sortable Column Headers & Keyboard Navigation.
