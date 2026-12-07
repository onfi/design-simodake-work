# Component Deep-Dive: Tables, Cards & Empty States

`@references/03-detailed-style-definition/components/tables-cards-and-empty-states(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function render_data_table(rows, container_W, min_table_W = 640):
  if container_W >= min_table_W:
    render_sticky_header_table(rows, numeric_align = "right", tabular_nums = true)
  else:
    render_stacked_kv_cards(rows, gap = 16)
```

## Grounded References & Standards
- **Edward R. Tufte (1983)**, *The Visual Display of Quantitative Information* (tabular clarity).
- **GOV.UK Design System**, *Tables & Empty State Patterns*.
