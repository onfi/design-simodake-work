# Surface & Elevation: Glossy Specular Bevel Surface
`@references/03-detailed-style-definition/surfaces-and-elevation/glossy-specular-bevel-aero-surface(...)`

## Intent & Definition
Glossy specular bevel surfaces evoke polished, translucent glass-like interface chrome. They combine a backdrop-blurred translucent body with a crisp upper-half specular horizon reflection and a dual-tone inner bevel (bright top catchlight and dark bottom inner rim) to convey depth and physical curvature.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Horizon Split | $y_h$ | $0.45 - 0.55$ | Normalized vertical position of the gloss break |
| Specular Peak | $I_{\text{spec}}$ | $0.35 - 0.70$ | Peak alpha of the upper reflection band |
| Bevel Width | $w_b$ | $1 - 2\,\text{px}$ | Thickness of top catchlight and bottom rim |
| Backdrop Blur | $\sigma_b$ | $12 - 24\,\text{px}$ | Gaussian blur radius of underlying content |

## Formula & Procedural Algorithm
The surface combines a blurred, tinted backdrop $B_{\sigma}$ with a piecewise vertical specular reflection $R(y)$ and a Fresnel-inspired perimeter rim $E(d)$:
$$R(y) = I_{\text{spec}} \cdot \mathbb{1}_{y \le y_h} \cdot \left(1 - 0.65 \frac{y}{y_h}\right)$$
$$C_{\text{out}}(x, y) = \text{Screen}\left(\text{Mix}(B_{\sigma}(x, y), C_{\text{tint}}, \alpha_{\text{tint}}),\, R(y)\right) + E_{\text{bevel}}(x, y)$$

```text
function render_glossy_bevel_surface(backdrop_rgb, u, v, y_h, i_spec, tint_rgb, alpha_tint):
    blurred = gaussian_blur(backdrop_rgb, sigma=16)
    base = mix(blurred, tint_rgb, alpha_tint)
    gloss = 0.0
    if v <= y_h:
        gloss = i_spec * (1.0 - 0.65 * (v / y_h))
    lit = screen_blend(base, vec3(gloss))
    if is_top_edge(v, px=1):
        lit = mix(lit, vec3(1.0), 0.75)
    elif is_bottom_edge(v, px=1):
        lit = mix(lit, vec3(0.0), 0.25)
    return lit
```

## Grounded References & Standards
- Schlick's Approximation for Fresnel specular reflectance at grazing angles.
- W3C Filter Effects Module Level 2 (`backdrop-filter: blur(...) saturate(...)`).
- W3C CSS Images Module Level 3 (multi-stop linear gradients with hard/near-hard color-stop transitions).
