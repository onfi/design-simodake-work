# Media: Blur-Up LQIP Progressive Reveal

`@references/04-page-and-asset-production/media/blur-up-lqip-progressive-reveal(lqip_width_px=24, blur_radius_px=18, transition_ms=320, aspect_lock=true)`

## Intent & Definition
Eliminates jarring layout shifts and blank image boxes by rendering an ultra-lightweight Low-Quality Image Placeholder (LQIP) blurred to fill the exact aspect-locked container, then cross-fading smoothly to the full-resolution asset upon decode completion.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `lqip_width_px` | pixels | $16$–$48$ | `24` | Micro-thumbnail width encoded inline (typically $< 600$ bytes) |
| `blur_radius_px` | pixels | $8$–$32$ | `18` | Gaussian blur radius applied to the upscaled LQIP |
| `transition_ms` | milliseconds | $150$–$600$ | `320` | Opacity cross-fade duration once full image is decoded |
| `aspect_lock` | boolean | `true` / `false` | `true` | Reserves intrinsic aspect ratio to guarantee $\text{CLS} = 0$ |

## Formula & Procedural Algorithm
To prevent transparent edge bleed when applying Gaussian blur of radius $\sigma_b$ to an upscaled LQIP, scale the placeholder slightly by $k_{\text{bleed}}$:
$$k_{\text{bleed}} = 1 + \frac{2\,\sigma_b}{\min(W,\, H)}$$

```text
function reveal_progressive_image(lqip_el, full_img_el, transition_ms):
  // Full image loads with opacity 0; decode() ensures no jank on paint
  await full_img_el.decode()
  full_img_el.opacity = 1.0
  after_ms(transition_ms):
    lqip_el.opacity = 0.0
```

## Grounded References & Standards
- **W3C Core Web Vitals** (Cumulative Layout Shift $\text{CLS} = 0$ via intrinsic `width`/`height` or `aspect-ratio`).
- **W3C HTML Living Standard** (`HTMLImageElement.decode()`).
