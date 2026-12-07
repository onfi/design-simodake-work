# Surface & Elevation: Oxidized Sepia Weathered Patina
`@references/03-detailed-style-definition/surfaces-and-elevation/oxidized-sepia-weathered-patina(...)`

## Intent & Definition
Oxidized sepia weathered patina conveys archival age, moisture exposure, and chemical paper yellowing. It shifts cool neutrals toward warm amber/sepia tones, concentrates darkening along perimeter edges, and overlays low-frequency organic mottling stains.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Sepia Mix | $\alpha_{\text{sep}}$ | $0.35 - 0.85$ | Strength of warm archival color matrix |
| Edge Vignette | $\gamma_v$ | $1.8 - 3.5$ | Radial exponent for perimeter darkening |
| Stain Intensity | $\alpha_{\text{stain}}$ | $0.10 - 0.30$ | Opacity of low-frequency foxing/mottling |
| Stain Scale | $f_s$ | $0.01 - 0.05\,\text{cycles/px}$ | Spatial frequency of blotch patterns |

## Formula & Procedural Algorithm
Base RGB values are transformed via an archival sepia matrix $M_{\text{ox}}$, then attenuated by a radial edge-aging vignette $V(x, y)$ and low-frequency stain field $S(x, y)$:
$$C_{\text{warm}} = (1 - \alpha_{\text{sep}}) C_{\text{base}} + \alpha_{\text{sep}} \left(M_{\text{ox}} C_{\text{base}}\right)$$
$$C_{\text{out}}(x, y) = C_{\text{warm}} \cdot \left(1 - k_v \left(\frac{r(x, y)}{r_{\max}}\right)^{\gamma_v}\right) \cdot \left(1 - \alpha_{\text{stain}} S(x, y)\right)$$

```text
function apply_oxidized_patina(rgb, u, v, alpha_sep, gamma_v, alpha_stain, f_s):
    sepia_r = dot(rgb, vec3(0.393, 0.769, 0.189))
    sepia_g = dot(rgb, vec3(0.349, 0.686, 0.168))
    sepia_b = dot(rgb, vec3(0.272, 0.534, 0.131))
    warm = mix(rgb, clamp(vec3(sepia_r, sepia_g, sepia_b), 0.0, 1.0), alpha_sep)
    r_norm = length(vec2(u - 0.5, v - 0.5)) / 0.7071
    vignette = 1.0 - 0.35 * (r_norm ** gamma_v)
    stain = clamp(fbm_noise(u * f_s * 100.0, v * f_s * 100.0, octaves=3) * 0.5 + 0.5, 0.0, 1.0)
    return warm * vignette * (1.0 - alpha_stain * stain)
```

## Grounded References & Standards
- W3C Filter Effects Module Level 1 (`sepia()` color matrix specification).
- Archival paper degradation and foxing morphology (cellulose oxidation and moisture rings).
- WCAG 2.2 Contrast (Minimum) SC 1.4.3: Verify darkened edges do not drop foreground text below $4.5:1$.
