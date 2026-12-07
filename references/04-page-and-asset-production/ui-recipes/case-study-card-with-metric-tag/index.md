# UI Recipe: Case Study Card with Metric Tag

`@references/04-page-and-asset-production/ui-recipes/case-study-card-with-metric-tag(aspect_ratio=1.6, max_tags=2, radius_dp=12)`

## Intent & Definition
Summarizes a customer outcome using a cover visual, a prominent quantitative metric badge, and a direct link to the full story.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `aspect_ratio` | ratio | $1.33$–$1.78$ | `1.6` | Width-to-height ratio of the card media header |
| `max_tags` | count | $1$–$3$ | `2` | Maximum metadata/industry tags per card |
| `radius_dp` | dp | $8$–$16$ | `12` | Card border radius |

## Formula & Procedural Algorithm
$$ H_{\text{media}} = \frac{W_{\text{card}}}{\text{aspect\_ratio}} $$

```text
function render_case_study_card(study):
  draw_media_frame(study.cover, aspect = 1.6, radius = 12)
  draw_metric_pill(study.headline_metric)
  draw_card_body(study.title, study.summary, tags = study.tags[:2])
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (media cards & badge restraint).
- **Nielsen Norman Group (NN/g)**, *Scannable Case Study Previews*.
