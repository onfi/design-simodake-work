# DataViz: Inline Sparkline Trend

`@references/04-page-and-asset-production/dataviz/inline-sparkline-trend(width_em=6.0, height_em=1.2, stroke_px=1.5)`

## Intent & Definition
A word-sized, high-resolution graphic embedded directly within text, tables, or stat cards to convey temporal shape, volatility, and trajectory without axes, gridlines, or legends. Maximizes data-ink ratio by reducing the time series to a continuous polyline with optional terminal endpoint and min/max markers.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `width_em` | em | $3.0\text{–}12.0$ | `6.0` | Horizontal span relative to surrounding type |
| `height_em` | em | $0.8\text{–}2.0$ | `1.2` | Vertical span matching cap-height or line-height |
| `stroke_px` | px | $1.0\text{–}2.5$ | `1.5` | Polyline stroke weight |
| `show_extrema` | boolean | `true \| false` | `true` | Highlight minimum, maximum, and terminal points |

## Formula & Procedural Algorithm
Normalized coordinate mapping for series $Y = \{y_0, y_1, \dots, y_{n-1}\}$ onto viewport $(W, H)$ with padding $p$:

$$x_i = p + \frac{i}{n - 1}(W - 2p), \quad y'_i = (H - p) - \frac{y_i - y_{\min}}{y_{\max} - y_{\min}}(H - 2p)$$

```text
function render_sparkline(series, W, H, pad):
  y_min = min(series); y_max = max(series)
  span = (y_max - y_min) > 0 ? (y_max - y_min) : 1.0
  points = []
  for i in 0 .. len(series) - 1:
    x = pad + (i / max(1, len(series) - 1)) * (W - 2 * pad)
    y = (H - pad) - ((series[i] - y_min) / span) * (H - 2 * pad)
    points.append((x, y))
  draw_polyline(points, stroke_width = stroke_px)
  draw_circle(points[-1], r = stroke_px * 1.5, fill = terminal_ink)
```

## Grounded References & Standards
- **Edward R. Tufte (2006)**, *Beautiful Evidence* (Chapter 2: Sparklines: Intense, Simple, Word-Sized Graphics).
- **William S. Cleveland & Robert McGill (1984)**, *Graphical Perception* (Banking to $45^\circ$ for slope judgment).
