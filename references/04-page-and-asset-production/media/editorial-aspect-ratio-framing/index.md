# Media: Editorial Aspect Ratio Framing

`@references/04-page-and-asset-production/media/editorial-aspect-ratio-framing(ratio=1.333, focal_x=0.5, focal_y=0.45, bleed_mode=false)`

## Intent & Definition
Enforces disciplined photographic proportions—such as $4:3$, $3:2$, $16:9$, $5:4$, or $21:9$—across editorial layouts while preserving subject integrity via focal-point anchoring. Prevents arbitrary container stretching or awkward subject decapitation across responsive breakpoints.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `ratio` | float ($w/h$) | $0.5$–$2.5$ | `1.333` | Target container aspect ratio ($4:3 = 1.333$, $3:2 = 1.5$, $16:9 = 1.778$) |
| `focal_x` | normalized float | $0.0$–$1.0$ | `0.5` | Horizontal focal anchor ($0$ = left, $1$ = right) |
| `focal_y` | normalized float | $0.0$–$1.0$ | `0.45` | Vertical focal anchor ($0$ = top, $1$ = bottom) |
| `bleed_mode` | boolean | `true` / `false` | `false` | Extends frame edge-to-edge past grid margins when `true` |

## Formula & Procedural Algorithm
Given source dimensions $(W_s, H_s)$ with ratio $r_s = W_s / H_s$ and target container ratio $r_t$:
$$\text{crop\_scale} = \begin{cases} r_s / r_t & \text{if } r_s > r_t \text{ (horizontal crop)} \\ r_t / r_s & \text{if } r_s < r_t \text{ (vertical crop)} \\ 1 & \text{otherwise} \end{cases}$$

```text
function compute_focal_crop_rect(W_s, H_s, r_t, focal_x, focal_y):
  r_s = W_s / H_s
  if r_s > r_t:
    crop_h = H_s
    crop_w = H_s * r_t
  else:
    crop_w = W_s
    crop_h = W_s / r_t
  origin_x = clamp(focal_x * W_s - crop_w / 2, 0, W_s - crop_w)
  origin_y = clamp(focal_y * H_s - crop_h / 2, 0, H_s - crop_h)
  return (origin_x, origin_y, crop_w, crop_h)
```

## Grounded References & Standards
- **ISO 216 / Photographic Aspect Ratios** ($3:2$ full-frame, $4:3$ medium format, $16:9$ widescreen).
- **W3C CSS Images Module Level 4** (`object-position` and `aspect-ratio` intrinsic sizing).
