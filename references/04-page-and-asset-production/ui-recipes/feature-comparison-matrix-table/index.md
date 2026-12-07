# UI Recipe: Feature Comparison Matrix Table

`@references/04-page-and-asset-production/ui-recipes/feature-comparison-matrix-table(sticky_header=true, zebra_rows=true, max_tiers=4)`

## Intent & Definition
Compares capabilities across pricing tiers using grouped rows, sticky column headers, zebra striping, and clear boolean/value indicators.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `sticky_header` | boolean | `true`/`false` | `true` | Keeps tier headers visible during vertical scroll |
| `zebra_rows` | boolean | `true`/`false` | `true` | Alternates subtle row backgrounds for horizontal tracking |
| `max_tiers` | count | $2$–$4$ | `4` | Maximum number of tier columns |

## Formula & Procedural Algorithm
$$ \text{row\_bg}(r) = \begin{cases} \text{surface\_alt} & r \bmod 2 = 1 \\ \text{surface\_base} & r \bmod 2 = 0 \end{cases} $$

```text
function render_comparison_matrix(groups, tiers):
  draw_sticky_header(tiers, max_cols = 4)
  for group in groups:
    draw_group_divider(group.title)
    for r, feat in enumerate(group.features):
      draw_matrix_row(feat, zebra = (r % 2 == 1))
```

## Grounded References & Standards
- **Nielsen Norman Group (NN/g)**, *Comparison Tables & Sticky Headers*.
- **W3C WCAG 2.2**, *Table Semantics (`scope='col'`, `scope='row'`)*.
