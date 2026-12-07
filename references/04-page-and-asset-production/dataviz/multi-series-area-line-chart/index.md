# DataViz: Multi-Series Area & Line Chart

`@references/04-page-and-asset-production/dataviz/multi-series-area-line-chart(interpolation=linear, area_opacity=0.18, direct_labels=true)`

## Intent & Definition
Tracks continuous quantitative change over time across multiple series. Line encoding emphasizes rate of change and crossings; translucent area fills emphasize cumulative volume or distance from baseline. Direct end-of-line labeling is preferred over detached legends to reduce eye-tracking saccades.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `interpolation` | enum | `linear \| monotone_cubic \| step` | `linear` | Curve interpolation between sampled points |
| `area_opacity` | alpha | $0.0\text{–}0.35$ | `0.18` | Fill opacity under line to prevent occlusion |
| `direct_labels` | boolean | `true \| false` | `true` | Place series labels at terminal data points |
| `stroke_px` | px | $1.5\text{–}3.0$ | `2.0` | Line stroke thickness |

## Formula & Procedural Algorithm
Linear mapping from domain $[t_{\min}, t_{\max}]$ and range $[y_{\min}, y_{\max}]$ to plot rectangle $(x_0, y_0, W, H)$:

$$X(t) = x_0 + \frac{t - t_{\min}}{t_{\max} - t_{\min}} W, \quad Y(y) = y_0 + H - \frac{y - y_{\min}}{y_{\max} - y_{\min}} H$$

```text
function render_multi_series_line(series_list, plot_rect):
  for s in series_list:
    pts = [ (map_x(p.t, plot_rect), map_y(p.y, plot_rect)) for p in s.points ]
    if area_opacity > 0:
      poly = pts + [(pts[-1].x, plot_rect.bottom), (pts[0].x, plot_rect.bottom)]
      draw_polygon(poly, fill = s.color, alpha = area_opacity)
    draw_polyline(pts, stroke = s.color, width = stroke_px)
    if direct_labels:
      draw_text(s.name, x = pts[-1].x + 6, y = pts[-1].y, align = "left")
```

## Grounded References & Standards
- **Edward R. Tufte (1983)**, *The Visual Display of Quantitative Information* (Direct labeling & data-ink maximization).
- **William S. Cleveland (1993)**, *Visualizing Data* (Aspect ratio & banking to $45^\circ$).
