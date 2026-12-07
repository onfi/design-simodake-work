# Surface & Elevation: Silkscreen Rough Ink Bleed Surface
`@references/03-detailed-style-definition/surfaces-and-elevation/silkscreen-rough-ink-bleed-surface(...)`

## Intent & Definition
Silkscreen rough ink bleed simulates pigment pressed through a woven mesh stencil onto porous paper or textile stock. Edges exhibit organic capillary wicking into substrate fibers, accompanied by subtle mesh-grid density variation and matte ink absorption.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Bleed Amplitude | $A_{\text{bleed}}$ | $1.5 - 5.0\,\text{px}$ | Maximum boundary displacement into fibers |
| Bleed Softness | $w_{\text{bleed}}$ | $0.8 - 2.5\,\text{px}$ | Feather width of capillary ink edge |
| Mesh Frequency | $f_m$ | $0.4 - 1.0\,\text{cycles/px}$ | Spatial frequency of woven screen pattern |
| Squeegee Dropoff | $\delta_m$ | $0.05 - 0.18$ | Max ink-density attenuation from mesh weave |

## Formula & Procedural Algorithm
The signed distance $d(x, y)$ to the printed shape is domain-warped by multi-octave fBm noise to model fiber wicking, while a cross-hatched mesh function $M(x, y)$ modulates pigment coverage:
$$d'(x, y) = d(x, y) + A_{\text{bleed}} \cdot \text{fBm}\left(f_w x, f_w y\right)$$
$$\alpha_{\text{ink}}(x, y) = \text{smoothstep}\left(w_{\text{bleed}}, -w_{\text{bleed}}, d'(x, y)\right) \cdot \left(1 - \delta_m \sin(\pi f_m x)\sin(\pi f_m y)\right)$$

```text
function apply_silkscreen_bleed(sdf_dist, x, y, a_bleed, w_bleed, f_m, delta_m, ink_rgb, paper_rgb):
    warp = fbm_noise(x * 0.25, y * 0.25, octaves=4)
    d_warped = sdf_dist + a_bleed * warp
    edge_alpha = smoothstep(w_bleed, -w_bleed, d_warped)
    mesh = 0.5 + 0.5 * sin(PI * f_m * x) * sin(PI * f_m * y)
    coverage = clamp(edge_alpha * (1.0 - delta_m * mesh), 0.0, 1.0)
    return multiply_blend(paper_rgb, mix(vec3(1.0), ink_rgb, coverage))
```

## Grounded References & Standards
- W3C SVG Filter Effects (`feTurbulence` + `feDisplacementMap` for organic boundary perturbation).
- Capillary wicking and porous media absorption models in printmaking.
- W3C Compositing and Blending Level 1 (`multiply` blending for subtractive pigment deposition).
