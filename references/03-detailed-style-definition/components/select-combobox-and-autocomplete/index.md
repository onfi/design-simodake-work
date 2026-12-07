# Component: Select, Combobox, and Autocomplete

`@references/03-detailed-style-definition/components/select-combobox-and-autocomplete(max_visible_items=8, option_height_dp=40, debounce_ms=150)`

## Intent & Definition
- Dropdown selection controls ranging from native/custom `<select>` menus ($6$–$15$ options) to searchable comboboxes ($> 15$ options) with keyboard typeahead and ARIA listbox semantics.
- Caps visible dropdown list height to prevent viewport overflow and highlights matched substrings.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `max_visible_items` | count | $5$–$10$ | `8` | Maximum visible rows before vertical scroll |
| `option_height_dp` | dp | $36$–$48$ | `40` | Height of each selectable option row |
| `debounce_ms` | ms | $80$–$300$ | `150` | Async filter debounce interval for combobox |

## Formula & Procedural Algorithm
Popover menu max height $H_{\text{menu}}$ is bounded by visible item count and viewport clearance:
$$H_{\text{menu}} = \min\left(N_{\text{max}} \cdot H_{\text{option}} + 2 P_y,\; 0.45 \cdot H_{\text{viewport}}\right)$$

```text
function render_combobox(query, options, max_items = 8, row_h = 40):
  filtered = filter_options(options, query)
  menu_h = min(len(filtered), max_items) * row_h + 8
  draw_listbox(height = menu_h, aria_activedescendant = active_id)
  for opt in filtered:
    draw_option_row(opt, h = row_h, highlight_match = query)
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA APG — Combobox & Listbox Patterns*.
- **Nielsen Norman Group**, *Dropdowns: Design Guidelines* (searchable combobox for $> 15$ items).
