# Color System: Metallic Iridescent Sheen

`@references/03-detailed-style-definition/color-systems/metallic-iridescent-sheen(base_lightness=0.68, specular_peak=0.94)`

## Intent & Definition
Simulates brushed metallic surfaces and thin-film iridescence by pairing a mid-lightness neutral or tinted base with narrow, high-lightness specular stops and subtle hue-shifted shadow troughs.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `base_lightness` | OKLCH $L$ | $0.55\text{–}0.78$ | `0.68` | Mid-tone metallic body lightness |
| `specular_peak` | OKLCH $L$ | $0.88\text{–}0.98$ | `0.94` | Highlight specular reflection lightness |

## Formula & Procedural Algorithm
Anisotropic sheen is modeled as a 5-stop lightness curve $[L_{\text{shadow}}, L_{\text{base}}, L_{\text{spec}}, L_{\text{base}}, L_{\text{shadow}}]$ with optional hue shift $\Delta h \in [10^\circ, 35^\circ]$ for iridescence:
$$L(t) = L_{\text{base}} + (L_{\text{spec}} - L_{\text{base}}) \cdot \exp\!\left(-\frac{(t - t_0)^2}{2\sigma^2}\right)$$

```text
function build_metallic_sheen_stops(h_base = 220, delta_h = 20):
  return [
    { pos: 0.00, color: oklch(0.42, 0.04, h_base - delta_h) },
    { pos: 0.35, color: oklch(0.68, 0.03, h_base) },
    { pos: 0.50, color: oklch(0.94, 0.02, h_base + delta_h) },
    { pos: 0.65, color: oklch(0.68, 0.03, h_base) },
    { pos: 1.00, color: oklch(0.38, 0.04, h_base - delta_h) }
  ]
```

## Grounded References & Standards
- **Cook & Torrance (1982)**, *A Reflectance Model for Computer Graphics* (specular microfacet highlights).
- **Björn Ottosson (2020)**, *Oklab / OKLCH* smooth hue-shifted interpolation.
- **W3C**, *CSS Color Module Level 4* (`in oklch` gradient interpolation).
