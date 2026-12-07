# UI Recipe: Kanban Board Column Recipe

`@references/04-page-and-asset-production/ui-recipes/kanban-board-column-recipe(col_w_dp=300, gap_dp=16, card_pad_dp=12)`

## Intent & Definition
Renders horizontally scrollable status columns with item counts, WIP limit indicators, and draggable task cards.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `col_w_dp` | dp | $260$–$340$ | `300` | Fixed width of each status column |
| `gap_dp` | dp | $12$–$24$ | `16` | Horizontal gutter between columns |
| `card_pad_dp` | dp | $10$–$16$ | `12` | Internal padding of each task card |

## Formula & Procedural Algorithm
$$ W_{\text{board}} = C \cdot \text{col\_w\_dp} + (C - 1) \cdot \text{gap\_dp} $$

```text
function render_kanban_board(columns, col_w = 300):
  for col in columns:
    over_wip = col.wip_limit and len(col.cards) > col.wip_limit
    draw_column_header(col.title, len(col.cards), warning = over_wip)
    draw_card_stack(col.cards, width = col_w, pad = 12)
```

## Grounded References & Standards
- **W3C WAI-ARIA**, *Keyboard Drag-and-Drop Alternatives for Board Cards*.
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (dense card surfaces).
