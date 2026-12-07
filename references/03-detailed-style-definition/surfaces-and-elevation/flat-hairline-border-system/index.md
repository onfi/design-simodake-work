# Surface & Elevation: Flat Hairline Border System
`@references/03-detailed-style-definition/surfaces-and-elevation/flat-hairline-border-system(...)`

## Intent & Definition
A flat hairline border system establishes structural hierarchy and container separation without simulated depth or drop shadows. It relies on sub-pixel or single-pixel-equivalent strokes paired with subtle luminance deltas between adjacent surfaces to define crisp, low-glare boundaries.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Physical Stroke Width | $w_{\text{phys}}$ | $1\,\text{px}$ | Minimum crisp device-pixel stroke |
| Logical Stroke Width | $w_{\text{log}}$ | $w_{\text{phys}} / \text{DPR}$ | CSS/logical unit thickness |
| Border Luminance Delta | $\Delta L^*$ | $4 - 12$ | Perceptual lightness difference from surface |
| Border Opacity | $\alpha_b$ | $0.08 - 0.22$ | Alpha blend over underlying canvas |
| Surface Contrast Ratio | $C_R$ | $1.08:1 - 1.35:1$ | Relative luminance ratio across boundary |

## Formula & Procedural Algorithm
Logical stroke width scales inversely with device pixel ratio ($\text{DPR}$) to preserve physical sharpness:
$$w_{\text{log}} = \frac{w_{\text{phys}}}{\max(1, \text{DPR})}$$
Border color $B$ is derived by blending a high-contrast ink $I$ over the local surface $S$ at opacity $\alpha_b$:
$$B = \alpha_b I + (1 - \alpha_b) S$$

```text
function compute_hairline_border(surface_rgb, ink_rgb, dpr, alpha_b):
    w_log = 1.0 / max(1.0, dpr)
    border_rgb = alpha_b * ink_rgb + (1.0 - alpha_b) * surface_rgb
    return { stroke_width: w_log, stroke_color: border_rgb }
```

## Grounded References & Standards
- W3C CSS Values and Units Module Level 4: Reference pixel and device pixel ratio scaling.
- CIE $L^*a^*b^*$ perceptual lightness ($\Delta L^*$) for low-contrast structural dividers.
- WCAG 2.2 Non-text Contrast (SC 1.4.11) for interactive boundary legibility.
