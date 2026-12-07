# Color System: Grainy Film Gradient

`@references/03-detailed-style-definition/color-systems/grainy-film-gradient(hue_start=25, hue_end=265, grain_sigma=0.03)`

## Intent & Definition
Blends warm-to-cool analog film color washes in perceptual OKLCH space while applying bounded micro-luminance dither ($\sigma_L$) to eliminate digital color banding and impart organic photochemical grain.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `hue_start` | degrees ($^\circ$) | $0\text{–}360$ | `25` | Warm emulsion starting hue |
| `hue_end` | degrees ($^\circ$) | $0\text{–}360$ | `265` | Cool shadow/twilight ending hue |
| `grain_sigma` | OKLCH $\Delta L$ | $0.01\text{–}0.06$ | `0.03` | Standard deviation of luminance grain |

## Formula & Procedural Algorithm
Stops interpolate smoothly in Oklab Cartesian coordinates $(a, b)$ to prevent muddy midpoints, perturbed by zero-mean Gaussian luminance noise:
$$L_{\text{film}}(x, y) = \text{clamp}\big(L_{\text{grad}}(x, y) + \mathcal{N}(0, \sigma_L^2),\; 0,\; 1\big)$$

```text
function build_grainy_film_gradient(h_start = 25, h_end = 265, sigma = 0.03):
  stop_a = oklch(0.76, 0.14, h_start)
  stop_b = oklch(0.58, 0.15, (h_start + h_end) / 2)
  stop_c = oklch(0.32, 0.11, h_end)
  for each pixel (x, y):
    base = oklab_interpolate([stop_a, stop_b, stop_c], t(x, y))
    L_noisy = clamp(base.L + gaussian_noise(0, sigma), 0.05, 0.96)
    output[x, y] = oklch(L_noisy, base.C, base.h)
  return output
```

## Grounded References & Standards
- **Björn Ottosson (2020)**, *Oklab / OKLCH* linear perceptual interpolation without gray dead-zones.
- **Floyd-Steinberg / Blue-Noise Dithering**, perceptual quantization noise shaping to suppress 8-bit gradient banding.
- **W3C**, *WCAG 2.2* (requiring localized backdrop scrims behind body text over variable gradient regions).
