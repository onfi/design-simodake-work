# Component: Breadcrumbs and Pagination

`@references/03-detailed-style-definition/components/breadcrumbs-and-pagination(max_visible_pages=7, separator_char=slash, item_min_dp=40)`

## Intent & Definition
- Hierarchical location trail (breadcrumbs) and multi-page dataset navigation (pagination) with ellipsis truncation for deep trees or large result sets.
- Marks the active node with `aria-current="page"` and preserves `tabular-nums` alignment across page numbers.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `max_visible_pages` | count | $5$–$9$ | `7` | Visible page buttons before ellipsis truncation |
| `separator_char` | enum | `slash`, `chevron` | `slash` | Visual delimiter between breadcrumb segments |
| `item_min_dp` | dp | $36$–$44$ | `40` | Minimum square tap target for page buttons |

## Formula & Procedural Algorithm
Pagination window around current page $p$ with total pages $N$ keeps first, last, and $k$ neighbors visible:
$$W(p, N) = \{1\} \cup \{\max(2, p-1), p, \min(N-1, p+1)\} \cup \{N\}$$

```text
function render_pagination(current, total, max_visible = 7):
  draw_nav(aria_label = "Pagination")
  draw_prev_button(disabled = (current == 1))
  for token in compute_window_with_ellipses(current, total, max_visible):
    draw_page_token(token, current = (token == current), tabular_nums = true)
  draw_next_button(disabled = (current == total))
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA APG — Breadcrumb Pattern* (`aria-current="page"`).
- **Nielsen Norman Group**, *Breadcrumbs: 11 Design Guidelines*.
