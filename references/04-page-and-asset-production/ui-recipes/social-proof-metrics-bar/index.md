# UI Recipe: Social Proof Metrics Bar

`@references/04-page-and-asset-production/ui-recipes/social-proof-metrics-bar(columns=4, tabular_nums=true, contrast_floor=75)`

## Intent & Definition
Presents 2–4 high-impact quantitative proof points (e.g., active users, uptime, latency) in a scannable horizontal band.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `columns` | count | $2$–$4$ | `4` | Number of metric cells per row on desktop |
| `tabular_nums` | boolean | `true`/`false` | `true` | Enables tabular lining numerals for vertical alignment |
| `contrast_floor` | APCA $|L^c|$ | $60$–$95$ | `75` | Minimum luminance contrast for metric values |

## Formula & Procedural Algorithm
$$ \text{cell\_width} = \frac{W_{\text{container}} - (n - 1) \cdot g}{n}, \quad n \in \{2, 3, 4\} $$

```text
function render_metrics_bar(metrics, max_cols = 4):
  assert len(metrics) <= max_cols
  for m in metrics:
    draw_kpi_value(m.value, font_feature = "tnum", contrast >= 75)
    draw_kpi_label(m.label, muted = true)
```

## Grounded References & Standards
- **Nielsen Norman Group (NN/g)**, *Scanning Patterns & Quantitative Trust Signals*.
- **W3C WCAG / APCA**, *Luminance Contrast for Display Numerals*.
