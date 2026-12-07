# Surface & Elevation: Neon Glow Border Emission
`@references/03-detailed-style-definition/surfaces-and-elevation/neon-glow-border-emission(...)`

## Intent & Definition
Neon glow border emission renders self-luminous, emissive edges against dark substrates. Rather than casting an external shadow, it stacks an over-bright, desaturated core stroke with progressively wider, saturated bloom halos using additive or screen-like compositing.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Core Stroke Width | $w_{\text{core}}$ | $1.5 - 3\,\text{px}$ | Sharp, high-luminance inner filament |
| Core Lightness | $L_{\text{core}}$ | $85\% - 98\%$ | Near-white center of emissive tube |
| Bloom Layer Count | $N_{\text{bloom}}$ | $2 - 4$ | Concentric outer glow falloff layers |
| Max Bloom Radius | $\sigma_{\text{max}}$ | $16 - 48\,\text{px}$ | Outer atmospheric scatter radius |

## Formula & Procedural Algorithm
The emissive profile $E(d)$ at distance $d$ from the border sums a tight core Gaussian and wide saturated bloom halos:
$$E(d) = I_{\text{core}} \exp\left(-\frac{d^2}{2 w_{\text{core}}^2}\right) + \sum_{k=1}^{N_{\text{bloom}}} I_k \exp\left(-\frac{d^2}{2 \sigma_k^2}\right)$$

```text
function build_neon_emission(hue, w_core, sigma_max, n_bloom):
    core_color = hsl(hue, 1.0, 0.92)
    halo_color = hsl(hue, 1.0, 0.55)
    glow_layers = []
    for k in range(1, n_bloom + 1):
        sigma_k = sigma_max * (k / n_bloom) ** 1.6
        alpha_k = 0.65 / k
        glow_layers.append({ blur: sigma_k, color: halo_color, alpha: alpha_k })
    return { stroke_width: w_core, stroke_color: core_color, halos: glow_layers }
```

## Grounded References & Standards
- Physically Based Bloom / Point Spread Function (PSF) atmospheric scattering.
- W3C CSS Backgrounds and Borders Module Level 3 (stacked `box-shadow` and `drop-shadow` emission).
- WCAG 2.2 Contrast (Minimum) SC 1.4.3: Ensure inner text remains legible against dark canvas without bloom washout.
