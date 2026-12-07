# Frame

`@references/00-layout-primitives/frame(ratio_w=16, ratio_h=9, focal_x=0.5, focal_y=0.5)`

## Intent & Definition
Enforces a deterministic aspect ratio $w : h$ (e.g., `16:9`, `4:5`, `1:1`) on any media slot before image load ($\text{CLS} = 0$), cropping overflow around focal anchor $(f_x, f_y) \in [0, 1]^2$. Use `Frame` for all photographs, thumbnails, and video embeds. Do not use `Frame` for uncropped diagrams or text-heavy cards.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `ratio_w` | number | $> 0$ | `16` | Aspect ratio numerator |
| `ratio_h` | number | $> 0$ | `9` | Aspect ratio denominator |
| `focal_x` | ratio | $[0, 1]$ | `0.5` | Horizontal focal anchor (`0` = left, `1` = right) |
| `focal_y` | ratio | $[0, 1]$ | `0.5` | Vertical focal anchor (`0` = top, `1` = bottom) |

## Formula & Procedural Algorithm
Frame height and focal-point crop offsets:
$$H_{\text{frame}} = W_{\text{frame}} \cdot \frac{h}{w}, \quad \text{scale} = \max\left(\frac{W_{\text{frame}}}{W_{\text{img}}},\ \frac{H_{\text{frame}}}{H_{\text{img}}}\right)$$

```text
function layout_frame(frame_W, ratio_w, ratio_h, img, fx, fy):
  frame_H = frame_W * (ratio_h / ratio_w)
  scale = max(frame_W / img.w, frame_H / img.h)
  crop_x = clamp(0, fx * img.w * scale - frame_W / 2, img.w * scale - frame_W)
  crop_y = clamp(0, fy * img.h * scale - frame_H / 2, img.h * scale - frame_H)
  draw_clipped(img, x = -crop_x, y = -crop_y, w = img.w * scale, h = img.h * scale)
```

## Grounded References & Standards
- **Heydon Pickering & Andy Bell**, *Every Layout* — *The Frame* (`aspect-ratio` + `object-fit: cover`).
- **Core Web Vitals**, *Core Web Vitals* — explicit aspect-ratio reservation for $\text{CLS} = 0$.
