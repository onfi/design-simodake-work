# Vector Asset: Decorative Corner Brackets and Ticks

`@references/04-page-and-asset-production/vectors/decorative-corner-brackets-and-ticks(arm_length=16, stroke_width=1.5, tick_step=12, tick_length=4)`

## Intent & Definition
Precision viewfinder-style L-brackets and ruler tick marks anchored to container corners or edges. Frames technical cards, media viewports, and callout panels with minimal stroke overhead.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `arm_length` | `px` | `8`–`48` | `16` | Length of each corner bracket arm |
| `stroke_width` | `px` | `1.0`–`3.0` | `1.5` | Stroke thickness of brackets and ticks |
| `tick_step` | `px` | `6`–`32` | `12` | Spacing between edge ruler ticks |
| `tick_length` | `px` | `2`–`10` | `4` | Length of perpendicular ruler ticks |

## Formula & Procedural Algorithm
For a bounding box $(0, 0, W, H)$ with arm length $L = \text{arm\_length}$, the four corner L-brackets are symmetric reflections of the top-left path:
$$\text{TL}: (0, L) \to (0, 0) \to (L, 0)$$
Edge ticks are placed at $x_m = m \cdot s_{\text{tick}}$ for $L < x_m < W - L$ with perpendicular height $h_{\text{tick}}$.

```text
function draw_corner_brackets_and_ticks(W, H, arm_L, tick_step, tick_L):
  // Top-left, Top-right, Bottom-right, Bottom-left
  draw_polyline([(0, arm_L), (0, 0), (arm_L, 0)])
  draw_polyline([(W - arm_L, 0), (W, 0), (W, arm_L)])
  draw_polyline([(W, H - arm_L), (W, H), (W - arm_L, H)])
  draw_polyline([(arm_L, H), (0, H), (0, H - arm_L)])
  for x in range(arm_L + tick_step, W - arm_L, tick_step):
    draw_line(x, 0, x, tick_L)
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`<polyline>`, `stroke-linecap="square"`).
- **ISO 5457**, *Technical product documentation — Sizes and layout of drawing sheets* (border and centering marks).
