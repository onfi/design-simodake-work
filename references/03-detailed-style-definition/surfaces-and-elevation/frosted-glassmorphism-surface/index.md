# Surface & Elevation: Frosted Glassmorphism Surface
`@references/03-detailed-style-definition/surfaces-and-elevation/frosted-glassmorphism-surface(...)`

## Intent & Definition
Frosted glassmorphism surface creates translucent depth by blurring and saturating the underlying backdrop while overlaying a semi-transparent tint and a subtle specular edge highlight. It establishes floating hierarchy without opaque occlusion, preserving spatial context of content beneath.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Backdrop Blur Radius | $\sigma_{\text{blur}}$ | $12 - 32\,\text{px}$ | Gaussian blur kernel radius applied to backdrop |
| Backdrop Saturation | $S_{\text{bg}}$ | $1.2 - 1.8$ | Chroma boost compensating for blur desaturation |
| Surface Tint Opacity | $\alpha_t$ | $0.12 - 0.35$ | Translucent fill alpha over blurred backdrop |
| Edge Highlight Alpha | $\alpha_e$ | $0.20 - 0.45$ | Top/left specular rim stroke opacity |

## Formula & Procedural Algorithm
The composited pixel $C_{\text{out}}$ applies a 2D Gaussian convolution $G_{\sigma}$ and saturation matrix $M_{\text{sat}}(S_{\text{bg}})$ to the backdrop $B$, then alpha-blends the surface tint $T$:
$$B_{\text{filtered}} = M_{\text{sat}}(S_{\text{bg}}) \cdot (G_{\sigma_{\text{blur}}} * B)$$
$$C_{\text{out}} = \alpha_t T + (1 - \alpha_t) B_{\text{filtered}}$$

```text
function render_frosted_surface(backdrop_buffer, blur_sigma, sat_factor, tint_rgb, alpha_t):
    blurred = gaussian_blur_2d(backdrop_buffer, blur_sigma)
    saturated = adjust_saturation(blurred, sat_factor)
    composited = alpha_t * tint_rgb + (1.0 - alpha_t) * saturated
    return composited
```

## Grounded References & Standards
- W3C Filter Effects Module Level 2 (`backdrop-filter: blur() saturate()`).
- Porter-Duff `source-over` alpha compositing over filtered backdrop buffers.
- WCAG 2.2 Contrast (Minimum) SC 1.4.3: Minimum $4.5:1$ foreground text contrast against worst-case blurred backdrop luminance.
