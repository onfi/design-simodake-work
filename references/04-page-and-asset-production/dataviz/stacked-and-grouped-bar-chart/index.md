# DataViz: Stacked and Grouped Bar Chart

`@references/04-page-and-asset-production/dataviz/stacked-and-grouped-bar-chart(mode=grouped, bar_gap_ratio=0.25, baseline_zero=true)`

## Intent & Definition
Compares discrete categorical magnitudes across one or more series. **Grouped** mode places series side-by-side on a common zero baseline for exact magnitude comparison; **Stacked** mode accumulates series vertically or horizontally to show part-to-whole composition alongside total magnitude.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `mode` | enum | `grouped \| stacked \| percent_stacked` | `grouped` | Layout arrangement for multi-series bars |
| `bar_gap_ratio` | ratio | $0.1\text{–}0.5$ | `0.25` | Inter-category whitespace relative to band width |
| `baseline_zero` | boolean | `true` | `true` | Mandatory zero baseline to prevent length distortion |
| `contrast_floor` | APCA $|L^c|$ | $45\text{–}90$ | `60` | Minimum contrast between adjacent series fills |

## Formula & Procedural Algorithm
For category $c$ and series $s \in \{0, \dots, k-1\}$ with value $v_{c,s} \ge 0$, total $T_c = \sum_{s=0}^{k-1} v_{c,s}$:

$$\text{Grouped: } h_{c,s} = \frac{v_{c,s}}{V_{\max}} H, \qquad \text{Stacked: } y_{c,s}^{\text{top}} = y_{c,s-1}^{\text{top}} + \frac{v_{c,s}}{V_{\max}^{\text{total}}} H$$

```text
function layout_bars(categories, series_data, mode, plot_rect):
  band_w = plot_rect.w / len(categories)
  inner_w = band_w * (1.0 - bar_gap_ratio)
  for c_idx, cat in enumerate(categories):
    x0 = plot_rect.x + c_idx * band_w + (band_w - inner_w) / 2
    if mode == "grouped":
      sub_w = inner_w / len(series_data)
      for s_idx, val in enumerate(series_data[cat]):
        draw_rect(x0 + s_idx * sub_w, plot_rect.bottom - scale(val), sub_w, scale(val))
    else:
      y_acc = plot_rect.bottom
      for s_idx, val in enumerate(series_data[cat]):
        h = (mode == "percent_stacked") ? (val / sum(series_data[cat])) * plot_rect.h : scale(val)
        draw_rect(x0, y_acc - h, inner_w, h)
        y_acc -= h
```

## Grounded References & Standards
- **William S. Cleveland & Robert McGill (1984)**, *Graphical Perception* (Position on common scale & length encoding).
- **Leland Wilkinson (2005)**, *The Grammar of Graphics* (Dodge vs. Stack position adjustments).
- **Mark A. Harrower & Cynthia A. Brewer (2003)**, *ColorBrewer* (Qualitative & CVD-safe categorical palettes).
