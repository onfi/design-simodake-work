# UI Recipe: Integration Ecosystem Logo Grid

`@references/04-page-and-asset-production/ui-recipes/integration-ecosystem-logo-grid(columns_desktop=4, card_pad_dp=20, max_desc_lines=2)`

## Intent & Definition
Organizes third-party or internal ecosystem integrations into filterable cards with normalized icons, category tags, and status.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `columns_desktop` | count | $3$–$5$ | `4` | Grid columns on desktop |
| `card_pad_dp` | dp | $16$–$28$ | `20` | Internal padding of each integration tile |
| `max_desc_lines` | lines | $1$–$3$ | `2` | Maximum description lines per tile |

## Formula & Procedural Algorithm
$$ W_{\text{tile}} = \frac{W_{\text{grid}} - (C - 1) \cdot g}{C} $$

```text
function render_integration_grid(integrations, category_filter):
  items = filter_by_category(integrations, category_filter)
  for item in items:
    draw_integration_tile(item.icon, item.name, item.desc, max_lines = 2, pad = 20)
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (uniform card grids).
- **Nielsen Norman Group (NN/g)**, *Category Filtering & Directory Patterns*.
