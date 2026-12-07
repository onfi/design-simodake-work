# Component: Data Table and Skeleton Loader

`@references/03-detailed-style-definition/components/data-table-and-skeleton-loader(row_height_dp=48, shimmer_duration_ms=1400, sticky_header=true)`

## Intent & Definition
- Structured multi-column data grid with sticky headers, right-aligned `tabular-nums` numeric columns, sortable column headers, and matching-geometry skeleton placeholders during async fetch.
- Prevents Cumulative Layout Shift (CLS) by locking skeleton row heights to actual data row heights.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `row_height_dp` | dp | $36$–$56$ | `48` | Data and skeleton row height |
| `shimmer_duration_ms` | ms | $1000$–$2000$ | `1400` | Skeleton shimmer sweep period |
| `sticky_header` | boolean | `true`, `false` | `true` | Pin `<thead>` during vertical scroll |

## Formula & Procedural Algorithm
Layout shift stays zero when skeleton height $H_{\text{skel}}$ equals populated table height:
$$H_{\text{skel}} = H_{\text{header}} + N_{\text{rows}} \cdot H_{\text{row}}, \quad \text{CLS} = 0$$

```text
function render_data_table(columns, rows, is_loading, row_h = 48):
  draw_sticky_header(columns, sortable = true)
  if is_loading:
    for i in 1..8:
      draw_skeleton_row(columns, height = row_h, shimmer_ms = 1400)
  else:
    for row in rows:
      draw_data_row(row, height = row_h, align_numbers = "right", tabular_nums = true)
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA APG — Table & Sortable Grid Patterns* (`aria-sort`).
- **Core Web Vitals**, *Cumulative Layout Shift (CLS)* ($\le 0.1$ target via geometry-matched skeletons).
