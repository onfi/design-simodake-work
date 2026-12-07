# UI Recipe: Featured Quote Editorial Pull

`@references/04-page-and-asset-production/ui-recipes/featured-quote-editorial-pull(max_measure_ch=60, quote_scale=1.5, avatar_dp=48)`

## Intent & Definition
Spotlights a single authoritative quote with generous whitespace, oversized quotation typography, and clear author attribution.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `max_measure_ch` | ch | $45$–$68$ | `60` | Maximum line length for optimal editorial readability |
| `quote_scale` | multiplier | $1.25$–$2.0$ | `1.5` | Type scale relative to body copy |
| `avatar_dp` | dp | $40$–$64$ | `48` | Author portrait diameter |

## Formula & Procedural Algorithm
$$ W_{\text{quote}} = \min(W_{\text{container}}, \text{max\_measure\_ch} \cdot 1\text{ch}) $$

```text
function render_editorial_pull_quote(quote, author, avatar_dp = 48):
  draw_blockquote(quote.text, max_ch = 60, line_height = 1.45)
  draw_attribution_row(author.name, author.role, avatar_size = avatar_dp)
```

## Grounded References & Standards
- **Robert Bringhurst (2004)**, *The Elements of Typographic Style* (measure & pull-quote rhythm).
- **W3C WCAG 2.2**, *Visual Presentation (1.4.8) Line Length*.
