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
$$W_{\text{table}} = \sum_{j=1}^{M} W_{\text{col}, j}, \quad \text{rows\_visible} = \left\lfloor \frac{H_{\text{vp}} - H_{\text{header}}}{H_{\text{row}}} \right\rfloor$$

```text
function layout_archival_table(H_vp, row_h, header_h, col_widths):
  total_w = sum(col_widths)
  visible_rows = floor((H_vp - header_h) / row_h)
  return (total_w, visible_rows)
```

## Grounded References & Standards
- **Edward Tufte (1990)**, *Envisioning Information* (Micro/Macro Readings & Tables).
- **W3C ARIA Grid Pattern**, Sortable Column Headers & Keyboard Navigation.
