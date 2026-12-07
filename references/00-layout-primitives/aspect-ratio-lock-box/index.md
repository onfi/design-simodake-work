# Layout Primitive: Aspect Ratio Lock Box

`@references/00-layout-primitives/aspect-ratio-lock-box(ratio_w=16, ratio_h=9, object_fit=cover)`

## Intent & Definition
- Intrinsic-ratio container primitive that reserves exact vertical space before media loads, preventing Cumulative Layout Shift (CLS).
- Supports standard editorial ratios (`16:9`, `4:3`, `1:1`, `3:4`) with focal-point-safe cropping.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `ratio_w` | number | $> 0$ | `16` | Aspect ratio numerator |
| `ratio_h` | number | $> 0$ | `9` | Aspect ratio denominator |
| `object_fit` | enum | `cover`, `contain` | `cover` | Media scaling mode inside locked box |

## Formula & Procedural Algorithm
Box height $H$ locks deterministically to rendered width $W$:
$$H = W \cdot \frac{r_h}{r_w}, \quad \text{CLS} = 0$$

```text
function render_aspect_box(w, ratio_w = 16, ratio_h = 9):
  h = w * (ratio_h / ratio_w)
  draw_container(width = w, height = h, overflow = "hidden")
```

## Grounded References & Standards
- **W3C**, *CSS Box Sizing Level 4 (`aspect-ratio`)*.
- **Core Web Vitals**, *Cumulative Layout Shift (CLS)*.
