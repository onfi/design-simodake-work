# Media: Polemic Monochrome with Red Banner

`@references/04-page-and-asset-production/media/polemic-monochrome-with-red-banner(banner_hex="#D61F1F", banner_tilt_deg=-3, contrast_gain=1.35, text_hex="#FFFFFF")`

## Intent & Definition
Pairs stark, high-contrast monochrome photography with a bold, solid vermilion-red typographic banner or diagonal bar cutting across the frame. Channels activist poster and manifesto aesthetics with immediate visual hierarchy and high-impact foreground/background separation.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `banner_hex` | sRGB hex | valid hex | `#D61F1F` | Solid chromatic banner background fill |
| `banner_tilt_deg` | degrees | $-15$–$15$ | `-3` | Angular tilt of the typographic banner strip |
| `contrast_gain` | float | $1.0$–$2.0$ | `1.35` | Sigmoidal contrast steepness for underlying monochrome photo |
| `text_hex` | sRGB hex | valid hex | `#FFFFFF` | Foreground banner headline color |

## Formula & Procedural Algorithm
Underlying RGB pixels convert to luminance $Y$ and pass through a centered logistic S-curve with gain $k = 4 \cdot \text{contrast\_gain}$:
$$Y' = \frac{1}{1 + \exp(-k(Y - 0.5))}$$
The rotated banner polygon $P(\theta)$ is composited opaquely over $Y'$, and banner text contrast must satisfy APCA $|L^c(C_{\text{text}}, C_{\text{banner}})| \ge 75$.

```text
function polemic_monochrome_banner(img, banner_hex, tilt_deg, gain, text_hex):
  assert apca_contrast(text_hex, banner_hex) >= 75
  mono = empty_gray(img.width, img.height)
  k = 4.0 * gain
  for (x, y) in img:
    Y = 0.2126 * img[x][y].r + 0.7152 * img[x][y].g + 0.0722 * img[x][y].b
    mono[x][y] = 1.0 / (1.0 + exp(-k * (Y - 0.5)))
  return overlay_rotated_banner(mono, banner_hex, tilt_deg, text_hex)
```

## Grounded References & Standards
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ for crisp headline contrast inside chromatic banners).
- **ITU-R BT.709** (luminance extraction prior to sigmoidal tonal expansion).
