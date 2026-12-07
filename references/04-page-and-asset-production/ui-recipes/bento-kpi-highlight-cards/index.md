# UI Recipe: Bento KPI Highlight Cards

`@references/04-page-and-asset-production/ui-recipes/bento-kpi-highlight-cards(grid_cols=12, gap_dp=16, radius_dp=16)`

## Intent & Definition
Composes asymmetric feature and KPI tiles on a 12-column bento grid with unified corner radii and internal padding.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `grid_cols` | count | $6$–$12$ | `12` | Base grid column count on desktop |
| `gap_dp` | dp | $12$–$24$ | `16` | Uniform gutter between bento tiles |
| `radius_dp` | dp | $12$–$24$ | `16` | Outer corner radius of each bento card |

## Formula & Procedural Algorithm
$$ \sum_{k \in \text{row}} \text{span}_k = \text{grid\_cols}, \quad r_{\text{inner}} = \max(4, r_{\text{outer}} - p) $$

```text
function place_bento_tiles(tiles, grid_cols = 12, gap_dp = 16):
  for tile in tiles:
    assert 1 <= tile.col_span <= grid_cols
    draw_card(tile, span = tile.col_span, gap = gap_dp, radius = 16)
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (concentric corner radii & card grids).
- **W3C CSS Grid Layout**, *Asymmetric 12-Column Track Sizing*.
