# UI Recipe: Testimonial Masonry Wall

`@references/04-page-and-asset-production/ui-recipes/testimonial-masonry-wall(columns_desktop=3, gap_dp=24, max_cards=9)`

## Intent & Definition
Arranges variable-length customer quotes into a balanced multi-column masonry grid with consistent card padding and attribution.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `columns_desktop` | count | $2$–$4$ | `3` | Number of vertical masonry columns on desktop |
| `gap_dp` | dp | $16$–$32$ | `24` | Gutter between cards horizontally and vertically |
| `max_cards` | count | $3$–$12$ | `9` | Maximum visible cards before pagination or expansion |

## Formula & Procedural Algorithm
$$ y_{\text{next}}(c) = \min_{k \in \{1..C\}} H_k + \text{gap\_dp} $$

```text
function pack_masonry(cards, columns = 3, gap_dp = 24):
  col_heights = [0] * columns
  for card in cards:
    c = argmin(col_heights)
    place_card(card, col = c, y = col_heights[c])
    col_heights[c] += card.measured_h + gap_dp
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (card hierarchy & whitespace).
- **Miller (1956)**, *Chunking & Visual Density Bounds*.
