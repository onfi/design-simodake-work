# Surface & Elevation: Translucent Neon Overlay Strip
`@references/03-detailed-style-definition/surfaces-and-elevation/translucent-neon-overlay-strip(...)`

## Intent & Definition
Translucent neon overlay strips layer high-chroma, semi-transparent fluorescent ribbons or tape bands across underlying typography and imagery. Unlike atmospheric glow borders, the strip itself acts as a crisp, tinted optical filter using screen or multiply compositing to highlight callouts, labels, or editorial redactions.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Strip Thickness | $h_s$ | $16 - 48\,\text{px}$ | Cross-sectional height of the fluorescent band |
| Strip Opacity | $\alpha_s$ | $0.55 - 0.85$ | Translucent tint strength over underlying content |
| Tilt Angle | $\theta_s$ | $-6^\circ - +6^\circ$ | Optional editorial tape rotation angle |
| Chroma Boost | $C^*$ | $0.24 - 0.36$ | High-chroma OKLCH saturation of the fluorescent ink |

## Formula & Procedural Algorithm
An oriented rectangular band of thickness $h_s$ rotated by $\theta_s$ around $(x_0, y_0)$ defines the strip mask $M_{\text{strip}}(x, y)$, which composites a high-chroma fluorescent hue $C_{\text{neon}}$ over the background $C_{\text{bg}}$:
$$d_{\perp}(x, y) = \left|(x - x_0)\sin\theta_s - (y - y_0)\cos\theta_s\right|$$
$$C_{\text{out}} = (1 - \alpha_s M_{\text{strip}}) C_{\text{bg}} + \alpha_s M_{\text{strip}} \cdot \text{Blend}_{M}\left(C_{\text{bg}}, C_{\text{neon}}\right)$$

```text
function render_neon_overlay_strip(bg_rgb, x, y, x0, y0, theta_s, h_s, neon_rgb, alpha_s, blend_mode):
    d_perp = abs((x - x0) * sin(theta_s) - (y - y0) * cos(theta_s))
    mask = smoothstep(h_s * 0.5 + 0.5, h_s * 0.5 - 0.5, d_perp)
    if blend_mode == "multiply":
        composited = bg_rgb * neon_rgb
    else:
        composited = 1.0 - (1.0 - bg_rgb) * (1.0 - neon_rgb)
    return mix(bg_rgb, composited, alpha_s * mask)
```

## Grounded References & Standards
- W3C Compositing and Blending Level 1 (`multiply`, `screen`, and `hard-light` operators).
- OKLCH Perceptual Color Space (wide-gamut high-chroma fluorescent ink targeting).
- WCAG 2.2 Contrast (Minimum) SC 1.4.3: Ensure text beneath or atop the translucent strip preserves $\ge 4.5:1$ contrast.
