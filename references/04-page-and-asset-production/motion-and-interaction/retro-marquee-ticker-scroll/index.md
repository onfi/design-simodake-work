# Motion & Interaction: Retro Marquee Ticker Scroll

`@references/04-page-and-asset-production/motion-and-interaction/retro-marquee-ticker-scroll(stepped ticker, broadcast crawl, high-contrast strip)`

## Intent & Definition
Drives a continuous or discretely stepped broadcast-style information strip across a bordered ticker bar, using crisp monospace or condensed glyph spacing, delimiter tokens, and optional stepped pixel quantization to evoke classic telemetry and broadcast crawls.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `scroll_speed_px_s` | `float` | `96.0` | Horizontal travel velocity in pixels per second. |
| `step_quantize_px` | `float` | `2.0` | Optional pixel grid quantization (`0` for smooth subpixel, `>0` for retro step). |
| `separator_token` | `string` | `" // "` | Repeating delimiter inserted between ticker segments. |
| `pause_on_hover_or_focus` | `bool` | `true` | Halts ticker motion on pointer hover or keyboard focus. |

## Formula & Procedural Algorithm
Raw displacement $x_{\text{raw}}(t) = -(v \cdot t) \bmod W_{\text{strip}}$ is optionally quantized to discrete pixel increments $x(t) = \Delta q \cdot \left\lfloor \frac{x_{\text{raw}}(t)}{\Delta q} \right\rfloor$ when $\Delta q > 0$.

```text
clone ticker message strip into two adjacent inline tracks of width W_strip
if prefers_reduced_motion:
  disable continuous translation and display static wrapped or scrollable strip
else:
  on each frame while not hovered or focused:
    raw_x = (raw_x - scroll_speed_px_s * delta_t) mod W_strip
    render_x = step_quantize_px > 0 ? floor(raw_x / step_quantize_px) * step_quantize_px : raw_x
    apply transform translate3d(render_x, 0, 0)
```

## Grounded References & Standards
- WCAG 2.2 Success Criterion 2.2.2 (Pause, Stop, Hide) for moving, blinking, or scrolling information.
- W3C CSS Transforms Module Level 1 & ARIA `aria-live="off"` on decorative duplicated tracks.
