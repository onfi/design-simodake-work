# Emphasis: Animated Underline Draw

`@references/04-page-and-asset-production/emphasis/animated-underline-draw(stroke_width=2, duration_ms=260, offset_px=4)`

## Intent & Definition
Reveals an underline stroke from left to right (or center outward) on hover, focus, or scroll-into-view, drawing attention to interactive links or key headline phrases without static visual clutter.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `stroke_width` | `px` | $1.5\text{–}4$ | `2` | Thickness of the drawn underline |
| `duration_ms` | `ms` | $150\text{–}450$ | `260` | Sweep duration when motion is enabled |
| `offset_px` | `px` | $2\text{–}8$ | `4` | Gap below the text baseline |

## Formula & Procedural Algorithm
The underline width scales linearly with normalized eased progress $p(t) \in [0, 1]$:
$$w(t) = w_{\text{text}} \cdot \text{ease\_out\_cubic}\!\left(\frac{t}{T_{\text{dur}}}\right)$$

```text
function animate_underline_draw(text_bounds, stroke_w = 2, duration_ms = 260, offset = 4):
  if prefers_reduced_motion():
    draw_line(text_bounds.x, text_bounds.baseline + offset, text_bounds.w, stroke_w)
    return
  for t in 0..duration_ms:
    p = ease_out_cubic(t / duration_ms)
    draw_line(text_bounds.x, text_bounds.baseline + offset, text_bounds.w * p, stroke_w)
```

## Grounded References & Standards
- **W3C**, *CSS Motion & `prefers-reduced-motion` Media Query* (instant fallback for motion-sensitive users).
- **W3C**, *WCAG 2.2 SC 2.4.7* (Focus Visible indicator clarity).
