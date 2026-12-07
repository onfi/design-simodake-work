# Media: Split-Curtain Before/After Media

`@references/04-page-and-asset-production/media/split-curtain-before-after-media(initial_split=0.5, orientation="horizontal", keyboard_step=0.05, handle_width_px=2)`

## Intent & Definition
Overlays two aligned visual states (e.g., raw vs. graded, wireframe vs. rendered, before vs. after) with an interactive draggable and keyboard-accessible divider curtain. Enables direct pixel-for-pixel comparison without toggling or losing spatial context.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `initial_split` | normalized float | $0.0$–$1.0$ | `0.5` | Starting divider position ($0.5$ = center) |
| `orientation` | enum | `"horizontal"`, `"vertical"` | `"horizontal"` | Axis along which the curtain slides |
| `keyboard_step` | normalized float | $0.01$–$0.1$ | `0.05` | Increment per arrow-key press for accessibility |
| `handle_width_px` | pixels | $1$–$4$ | `2` | Hairline divider rule thickness |

## Formula & Procedural Algorithm
Normalized split ratio $s \in [0, 1]$ from pointer coordinate $x_p$ inside container $[x_0, x_0 + W]$:
$$s = \text{clamp}\left(\frac{x_p - x_0}{W},\, 0,\, 1\right)$$
The top layer is clipped to `inset(0 (1 - s)*100% 0 0)` (horizontal mode) so both images remain identically scaled and aligned.

```text
function update_split_curtain(pointer_x, rect_left, rect_width):
  s = clamp((pointer_x - rect_left) / rect_width, 0.0, 1.0)
  clip_right_pct = (1.0 - s) * 100.0
  handle_left_pct = s * 100.0
  return (s, clip_right_pct, handle_left_pct)
```

## Grounded References & Standards
- **W3C WAI-ARIA Authoring Practices** (`role="slider"`, `aria-valuenow`, `aria-valuemin="0"`, `aria-valuemax="100"`).
- **W3C CSS Masking Module Level 1** (`clip-path: inset(...)`).
