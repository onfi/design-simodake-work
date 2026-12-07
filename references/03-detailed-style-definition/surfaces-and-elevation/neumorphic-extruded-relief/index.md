# Surface & Elevation: Neumorphic Extruded Relief
`@references/03-detailed-style-definition/surfaces-and-elevation/neumorphic-extruded-relief(...)`

## Intent & Definition
Neumorphic extruded relief depicts elements as seamlessly molded out of (or pressed into) the same continuous substrate as the background. Because surface and background share the exact same base color, form is revealed exclusively by opposing light and dark directional shadows.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Light Source Angle | $\theta_L$ | $135^\circ$ (top-left) | Canonical directional illumination vector |
| Extrusion Distance | $d_{\text{ext}}$ | $4 - 12\,\text{px}$ | Symmetric X/Y shadow offset magnitude |
| Blur-to-Offset Ratio | $k_{\sigma}$ | $2.0$ | Standard ratio $\sigma = k_{\sigma} \cdot d_{\text{ext}}$ |
| Light Shadow Delta | $\Delta L_+$ | $+8\% \text{ to } +14\%$ | Lightness boost for highlight shadow |
| Dark Shadow Delta | $\Delta L_-$ | $-10\% \text{ to } -18\%$ | Lightness drop for occlusion shadow |

## Formula & Procedural Algorithm
Given base surface lightness $L_0$, extrusion distance $d_{\text{ext}}$, and state $s \in \{+1 \text{ (extruded)}, -1 \text{ (debossed)}\}$:
$$S_{\text{light}} = \left(-s \cdot d_{\text{ext}}, -s \cdot d_{\text{ext}}, 2 d_{\text{ext}}, L_0 + \Delta L_+\right)$$
$$S_{\text{dark}} = \left(+s \cdot d_{\text{ext}}, +s \cdot d_{\text{ext}}, 2 d_{\text{ext}}, L_0 - \Delta L_-\right)$$

```text
function compute_neumorphic_relief(base_hsl, d_ext, is_pressed):
    s = -1 if is_pressed else 1
    inset_flag = is_pressed
    blur = 2.0 * d_ext
    light_color = adjust_lightness(base_hsl, +0.10)
    dark_color  = adjust_lightness(base_hsl, -0.14)
    return [
        { inset: inset_flag, x: -s * d_ext, y: -s * d_ext, blur: blur, color: light_color },
        { inset: inset_flag, x:  s * d_ext, y:  s * d_ext, blur: blur, color: dark_color }
    ]
```

## Grounded References & Standards
- Shape-from-shading (bas-relief) psychophysical depth perception.
- W3C CSS Backgrounds and Borders Module Level 3 (dual symmetric `box-shadow`).
- WCAG 2.2 Non-text Contrast (SC 1.4.11): Requires an explicit focus/active hairline or high-contrast indicator since low-contrast relief alone may fail $3:1$ boundary contrast.
