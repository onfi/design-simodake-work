# DataViz: KPI Stat Card with Delta

`@references/04-page-and-asset-production/dataviz/kpi-stat-card-with-delta(scale_factor=1.0, contrast_floor=75, tabular_nums=true)`

## Intent & Definition
Displays a primary scalar metric alongside its relative or absolute period-over-period change ($\Delta$) and directional polarity. Designed for rapid executive scanning with strict typographic hierarchy, tabular numerals, and color-independent directional signifiers (arrows or plus/minus prefixes) to maintain accessibility for color-vision-deficient readers.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5\text{–}2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $60\text{–}105$ | `75` | Minimum luminance contrast floor for primary value |
| `tabular_nums` | boolean | `true \| false` | `true` | Enforce fixed-width tabular figures for alignment |
| `delta_format` | enum | `percent \| absolute \| both` | `percent` | Formatting mode for period-over-period change |

## Formula & Procedural Algorithm
Relative change $\Delta_{\text{rel}}$ and absolute change $\Delta_{\text{abs}}$ between current value $V_t$ and baseline $V_{t-1}$:

$$\Delta_{\text{abs}} = V_t - V_{t-1}, \quad \Delta_{\text{rel}} = \begin{cases} \frac{V_t - V_{t-1}}{|V_{t-1}|} \times 100\% & V_{t-1} \neq 0 \\ \text{undefined} & V_{t-1} = 0 \end{cases}$$

```text
function render_kpi_stat_card(label, v_curr, v_prev, polarity_good_up):
  delta_abs = v_curr - v_prev
  delta_rel = (v_prev != 0) ? (delta_abs / abs(v_prev)) * 100.0 : null
  direction = (delta_abs > 0) ? "UP" : (delta_abs < 0) ? "DOWN" : "FLAT"
  is_positive_outcome = (direction == "UP" and polarity_good_up) or (direction == "DOWN" and not polarity_good_up)
  glyph = (direction == "UP") ? "▲" : (direction == "DOWN") ? "▼" : "—"
  draw_text(label, role = "caption")
  draw_text(format_tabular(v_curr), role = "display_metric")
  draw_badge(glyph + format_delta(delta_rel), semantic = is_positive_outcome ? "positive" : "negative")
```

## Grounded References & Standards
- **Edward R. Tufte (1983)**, *The Visual Display of Quantitative Information* (Data-Ink Ratio & Typographic Clarity).
- **Stephen Few (2006)**, *Information Dashboard Design* (KPI & Alerting Patterns).
- **W3C WCAG 2.2**, *Success Criterion 1.4.1: Use of Color* (Non-color directional signifiers).
