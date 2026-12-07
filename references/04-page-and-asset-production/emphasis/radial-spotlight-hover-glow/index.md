# Emphasis: Radial Spotlight Hover Glow

`@references/04-page-and-asset-production/emphasis/radial-spotlight-hover-glow(radius_px=240, peak_alpha=0.14, border_alpha=0.35)`

## Intent & Definition
Tracks pointer coordinates across a card or grid surface to render a soft radial luminance gradient beneath the cursor, illuminating borders and surface depth on interaction without permanent visual noise.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `radius_px` | `px` | $140\text{–}360$ | `240` | Outer falloff radius of the radial gradient |
| `peak_alpha` | alpha | $0.06\text{–}0.24$ | `0.14` | Maximum surface glow opacity at pointer center |
| `border_alpha` | alpha | $0.15\text{–}0.55$ | `0.35` | Peak border-highlight opacity near pointer |

## Formula & Procedural Algorithm
The radial falloff at distance $d = \sqrt{(x - x_p)^2 + (y - y_p)^2}$ from pointer $(x_p, y_p)$ decays smoothly to zero at $R$:
$$\alpha(d) = \alpha_{\text{peak}} \cdot \max\!\left(0,\; 1 - \frac{d}{R}\right)^2$$

```text
function update_radial_spotlight(card_rect, pointer_pt, radius = 240, peak_alpha = 0.14):
  local_x = pointer_pt.x - card_rect.x
  local_y = pointer_pt.y - card_rect.y
  draw_radial_gradient(local_x, local_y, radius, inner_alpha = peak_alpha, outer_alpha = 0)
```

## Grounded References & Standards
- **Björn Ottosson (2020)**, *Oklab / OKLCH* (Perceptually uniform luminance falloff without hue shift).
- **W3C**, *Pointer Events Level 3* (Smooth coordinate tracking).
