# UI Recipe: Alternating Zigzag Feature Rows

`@references/04-page-and-asset-production/ui-recipes/alternating-zigzag-feature-rows(row_gap_dp=96, media_ratio=0.52, stack_bp_dp=768)`

## Intent & Definition
Pairs narrative copy with supporting media in alternating left/right rows that collapse cleanly to media-first or copy-first on mobile.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `row_gap_dp` | dp | $64$–$128$ | `96` | Vertical spacing between consecutive feature rows |
| `media_ratio` | ratio | $0.45$–$0.60$ | `0.52` | Fraction of row width allocated to the media column |
| `stack_bp_dp` | dp | $640$–$900$ | `768` | Viewport width below which columns stack vertically |

## Formula & Procedural Algorithm
$$ W_{\text{media}} = \text{media\_ratio} \cdot (W_{\text{row}} - g), \quad W_{\text{copy}} = (1 - \text{media\_ratio}) \cdot (W_{\text{row}} - g) $$

```text
function layout_zigzag_rows(rows, media_ratio = 0.52):
  for idx, row in enumerate(rows):
    media_first_desktop = (idx % 2 == 1)
    render_two_col(row.copy, row.media, ratio = media_ratio, reverse = media_first_desktop)
```

## Grounded References & Standards
- **Nielsen Norman Group (NN/g)**, *Z-Pattern & Alternating Feature Layouts*.
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (section rhythm).
