# Surface & Elevation: High-Contrast Photocopier Grain
`@references/03-detailed-style-definition/surfaces-and-elevation/photocopy-xerox-high-contrast-grain(...)`

## Intent & Definition
High-contrast photocopier grain replicates the raw, electrostatic toner aesthetic of analog office duplication. It compresses midtones into stark black-and-white extremes via steep thresholding while introducing stochastic toner speckle, edge-ink dropout, and subtle directional drum streaks.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Threshold Midpoint | $L_{\text{th}}$ | $0.40 - 0.65$ | Luminance pivot separating toner from paper |
| Contrast Steepness | $k$ | $12 - 40$ | Sigmoid slope controlling tonal binarization |
| Toner Noise Weight | $\alpha_t$ | $0.15 - 0.45$ | Amplitude of stochastic speckle before threshold |
| Grain Frequency | $f_t$ | $0.8 - 1.8\,\text{cycles/px}$ | Spatial frequency of electrostatic toner clusters |

## Formula & Procedural Algorithm
Input luminance $L(x, y)$ is perturbed by high-frequency toner noise $N_t(x, y)$ and passed through a steep logistic threshold $\sigma(\cdot)$, optionally combined with a directional drum streak term $D(x)$:
$$L_{\text{in}}(x, y) = L(x, y) + \alpha_t \left(N_t(x, y) - 0.5\right) + \beta_d D(x)$$
$$L_{\text{out}}(x, y) = \frac{1}{1 + \exp\left(-k \left(L_{\text{in}}(x, y) - L_{\text{th}}\right)\right)}$$

```text
function apply_photocopy_grain(luma, x, y, l_th, k, alpha_t, f_t):
    toner_noise = fbm_noise(x * f_t, y * f_t, octaves=3)
    drum_streak = 0.04 * (value_noise(x * 0.15, 0.0) - 0.5)
    l_perturbed = clamp(luma + alpha_t * (toner_noise - 0.5) + drum_streak, 0.0, 1.0)
    binarized = 1.0 / (1.0 + exp(-k * (l_perturbed - l_th)))
    return mix(paper_white, toner_black, 1.0 - binarized)
```

## Grounded References & Standards
- Digital Halftoning & Stochastic Screening (error diffusion and blue-noise thresholding).
- W3C SVG Filter Effects (`feTurbulence` + `feComponentTransfer` discrete/table transfer).
- WCAG 2.2 Contrast (Minimum) SC 1.4.3: Maintain clean text-layer separation or mask noise away from body copy.
