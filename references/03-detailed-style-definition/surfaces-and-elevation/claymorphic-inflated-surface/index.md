# Surface & Elevation: Claymorphic Inflated Surface
`@references/03-detailed-style-definition/surfaces-and-elevation/claymorphic-inflated-surface(...)`

## Intent & Definition
Claymorphic inflated surface models soft, pillowy 3D forms reminiscent of matte modeling clay. It combines large, rounded corner radii with dual opposing inner shadows (a bright top-left inner highlight and a tinted bottom-right inner shadow) plus a soft outer drop shadow.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Corner Radius | $r_c$ | $20 - 40\,\text{px}$ | Generous curvature for pillowed silhouette |
| Inner Highlight Blur | $\sigma_{\text{in}+}$ | $8 - 16\,\text{px}$ | Softness of top-left inner specular rim |
| Inner Shadow Blur | $\sigma_{\text{in}-}$ | $10 - 20\,\text{px}$ | Softness of bottom-right inner occlusion |
| Outer Drop Blur | $\sigma_{\text{out}}$ | $20 - 40\,\text{px}$ | Diffuse external shadow radius |
| Hue-Shifted Shadow Alpha | $\alpha_s$ | $0.18 - 0.35$ | Tinted shadow opacity (never pure black) |

## Formula & Procedural Algorithm
Three shadow primitives compose the inflated volume: an outer tinted shadow $S_{\text{out}}$, an inner dark-tinted shadow $S_{\text{in}-}$ at $(-\Delta x, -\Delta y)$, and an inner bright highlight $S_{\text{in}+}$ at $(+\Delta x, +\Delta y)$:
$$C_{\text{clay}} = C_{\text{base}} \oplus S_{\text{out}}(+\Delta x, +\Delta y, \sigma_{\text{out}}) \oplus S_{\text{in}-}(-\Delta x, -\Delta y, \sigma_{\text{in}-}) \oplus S_{\text{in}+}(+\Delta x, +\Delta y, \sigma_{\text{in}+})$$

```text
function build_claymorphic_surface(base_color, radius, dx, dy, sigma_out, sigma_in):
    outer_shadow = { inset: false, x: dx, y: dy * 1.5, blur: sigma_out, color: darken_saturate(base_color, 0.25) }
    inner_dark   = { inset: true,  x: -dx, y: -dy, blur: sigma_in, color: darken_saturate(base_color, 0.20) }
    inner_light  = { inset: true,  x: dx, y: dy, blur: sigma_in * 0.8, color: lighten(base_color, 0.35) }
    return { border_radius: radius, shadows: [outer_shadow, inner_dark, inner_light] }
```

## Grounded References & Standards
- W3C CSS Backgrounds and Borders Module Level 3 (`box-shadow` with `inset` keyword).
- Lambertian diffuse shading approximation for matte, non-specular soft solids.
- Perceptual color darkening (increasing chroma while lowering lightness) to avoid muddy gray shadows.
