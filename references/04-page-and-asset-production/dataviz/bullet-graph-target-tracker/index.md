# DataViz: Bullet Graph Target Tracker

`@references/04-page-and-asset-production/dataviz/bullet-graph-target-tracker(orientation=horizontal, band_count=3, bar_height_ratio=0.45)`

## Intent & Definition
A compact, high-density replacement for radial gauges and meters. Encodes a primary quantitative measure (inner bar), a comparative target marker (perpendicular tick), and qualitative performance ranges (stepped neutral background bands such as poor, satisfactory, good) on a single linear scale.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `orientation` | enum | `horizontal \| vertical` | `horizontal` | Primary axis direction |
| `band_count` | integer | $2\text{–}4$ | `3` | Number of qualitative background bands |
| `bar_height_ratio` | ratio | $0.30\text{–}0.60$ | `0.45` | Feature bar height relative to band height |
| `target_stroke_px` | px | $2.0\text{–}3.5$ | `2.5` | Thickness of the comparative target line |

## Formula & Procedural Algorithm
Given domain $[0, M_{\max}]$, feature value $v$, target $t$, and qualitative thresholds $\{b_1, b_2, \dots, b_k\}$:

$$x(q) = x_0 + \frac{q}{M_{\max}} W, \quad y_{\text{bar}} = y_0 + \frac{1 - r_{\text{bar}}}{2} H$$

```text
function render_bullet_graph(x0, y0, W, H, val, target, bands, max_val):
  for i, b in enumerate(bands):
    draw_rect(x0, y0, W * (b / max_val), H, fill = neutral_ramp[i])
  bar_h = H * bar_height_ratio
  draw_rect(x0, y0 + (H - bar_h) / 2, W * (val / max_val), bar_h, fill = primary_ink)
  tx = x0 + W * (target / max_val)
  draw_line(tx, y0 + 0.1 * H, tx, y0 + 0.9 * H, width = target_stroke_px, stroke = target_ink)
```

## Grounded References & Standards
- **Stephen Few (2005)**, *Bullet Graph Design Specification* (Perceptual Edge).
- **William S. Cleveland & Robert McGill (1984)**, *Graphical Perception* (Position on common linear scale).
