# Layout Primitive: Subgrid Aligned Shelf

`@references/00-layout-primitives/subgrid-aligned-shelf(columns=3, row_tracks=4, gap_px=24)`

## Intent & Definition
- Multi-card shelf primitive using subgrid row inheritance so card titles, descriptions, metadata, and bottom CTAs align horizontally across all sibling cards regardless of text length.
- Eliminates ragged vertical card bottoms in pricing, feature, and catalog grids.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `columns` | count | $2$–$4$ | `3` | Number of side-by-side cards on desktop |
| `row_tracks` | count | $3$–$5$ | `4` | Internal card row tracks inherited from parent grid |
| `gap_px` | px | $16$–$32$ | `24` | Gutter between cards |

## Formula & Procedural Algorithm
Each card spans $R_{\text{tracks}}$ shared parent rows so row $k$ height equals the maximum content height across all $N_{\text{cols}}$ cards:
$$H_{\text{row}, k} = \max_{j \in [1, N_{\text{cols}}]} h_{j, k}$$

```text
function render_subgrid_shelf(cards, cols = 3, tracks = 4):
  draw_parent_grid(columns = cols, gap = 24)
  for card in cards:
    draw_subgrid_card(card, grid_row = "span " + tracks, subgrid_rows = true)
```

## Grounded References & Standards
- **W3C**, *CSS Grid Layout Module Level 2 (`subgrid`)*.
- **Heydon Pickering**, *Every Layout — Aligned Card Grids*.
