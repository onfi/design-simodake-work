# Surface & Elevation: Paper Grain and Tactile Noise
`@references/03-detailed-style-definition/surfaces-and-elevation/paper-grain-and-tactile-noise(...)`

## Intent & Definition
Paper grain and tactile noise introduces high-frequency micro-texture across flat or gradient surfaces to eliminate digital banding and evoke physical print or uncoated paper stock. It operates as a subtle, non-distracting luminance perturbation blended over the base fill.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Noise Frequency | $f_n$ | $0.6 - 1.2\,\text{cycles/px}$ | Spatial frequency of fractal noise |
| Octaves | $N_{\text{oct}}$ | $2 - 4$ | Number of fBm (fractional Brownian motion) octaves |
| Grain Opacity | $\alpha_g$ | $0.03 - 0.08$ | Subtlety threshold to preserve legibility |
| Blend Mode | $M_{\text{blend}}$ | `overlay` / `soft-light` | Contrast-preserving compositing operator |

## Formula & Procedural Algorithm
Monochromatic procedural grain $N(x, y)$ is generated via $N_{\text{oct}}$ octaves of value/simplex noise and composited using soft-light or overlay blending at low opacity $\alpha_g$:
$$N(x, y) = \sum_{k=0}^{N_{\text{oct}}-1} \frac{1}{2^k} \cdot \text{noise}\left(2^k f_n x, 2^k f_n y\right)$$
$$C_{\text{out}} = (1 - \alpha_g) C_{\text{base}} + \alpha_g \cdot \text{Blend}_{\text{soft-light}}(C_{\text{base}}, N(x, y))$$

```text
function apply_paper_grain(base_rgb, x, y, freq, octaves, alpha_g):
    n = 0.0
    amp = 0.5
    for k in range(0, octaves):
        n += amp * simplex_noise(x * freq * (2 ** k), y * freq * (2 ** k))
        amp *= 0.5
    grain_gray = clamp(0.5 + 0.5 * n, 0.0, 1.0)
    blended = soft_light_blend(base_rgb, vec3(grain_gray))
    return (1.0 - alpha_g) * base_rgb + alpha_g * blended
```

## Grounded References & Standards
- W3C SVG Filter Effects (`feTurbulence` with `fractalNoise` and `feColorMatrix` desaturation).
- W3C Compositing and Blending Level 1 (`soft-light` and `overlay` blend formulas).
- Digital dithering theory for 8-bit gradient de-banding.
