# UI Recipe: Filterable Gallery Toolbar

`@references/04-page-and-asset-production/ui-recipes/filterable-gallery-toolbar(chip_h_dp=36, hitbox_dp=44, sort_options=4)`

## Intent & Definition
Combines horizontal category filter chips, a sort selector, and an active-result counter above a responsive content grid.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `chip_h_dp` | dp | $32$–$40$ | `36` | Visual height of each filter chip |
| `hitbox_dp` | dp | $44$–$48$ | `44` | Minimum touch target height around each chip |
| `sort_options` | count | $2$–$6$ | `4` | Number of sort criteria in the dropdown |

## Formula & Procedural Algorithm
$$ \text{hitbox}(\text{chip}) \ge 44\text{ dp}, \quad N_{\text{visible}} = |\text{apply\_filters}(\text{items})| $$

```text
function render_gallery_toolbar(categories, active_cat, sort_by):
  draw_chip_row(categories, active = active_cat, hitbox >= 44)
  draw_sort_select(sort_by)
  draw_result_count(len(filtered_items))
```

## Grounded References & Standards
- **Baymard Institute**, *Product List Filtering & Sorting UX*.
- **Fitts's Law**, *44 dp Hitbox Padding on Compact Chips*.
