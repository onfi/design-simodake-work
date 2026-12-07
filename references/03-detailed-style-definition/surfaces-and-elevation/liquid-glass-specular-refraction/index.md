# Surface & Elevation: Liquid Glass Specular Refraction
`@references/03-detailed-style-definition/surfaces-and-elevation/liquid-glass-specular-refraction(...)`

## Intent & Definition
Liquid glass specular refraction simulates curved optical lenses and fluid dielectric surfaces. Beyond uniform backdrop blur, it applies edge-weighted displacement refraction, Fresnel rim reflections, and directional specular highlights to convey thickness and optical curvature.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Index of Refraction | $\eta$ | $1.33 - 1.52$ | Optical bending ratio (water to crown glass) |
| Edge Curvature Thickness | $d_{\text{rim}}$ | $6 - 18\,\text{px}$ | Width of the bevelled refractive perimeter |
| Fresnel Exponent | $p_F$ | $3.0 - 5.0$ | Falloff power for grazing-angle reflection |
| Specular Intensity | $I_{\text{spec}}$ | $0.35 - 0.85$ | Peak brightness of directional rim highlight |

## Formula & Procedural Algorithm
Using signed distance $d$ from the shape boundary and surface normal $\mathbf{n}(d)$ across the bevel $d_{\text{rim}}$, the refracted backdrop UV offset $\Delta \mathbf{u}$ and Fresnel reflectance $F$ are:
$$\Delta \mathbf{u} = \left(1 - \frac{1}{\eta}\right) \cdot \mathbf{n}_{\text{xy}}(d) \cdot \max\left(0, 1 - \frac{d}{d_{\text{rim}}}\right)$$
$$F(\theta) = F_0 + (1 - F_0)(1 - \cos\theta)^{p_F}, \quad F_0 = \left(\frac{1 - \eta}{1 + \eta}\right)^2$$

```text
function shade_liquid_glass(uv, sdf_dist, normal_xy, eta, d_rim, p_f, light_dir):
    rim_weight = max(0.0, 1.0 - sdf_dist / d_rim)
    refract_uv = uv + (1.0 - 1.0 / eta) * normal_xy * rim_weight
    f0 = ((1.0 - eta) / (1.0 + eta)) ** 2
    cos_theta = clamp(dot(normal_xy, vec2(0.0, 0.0)), 0.0, 1.0)
    fresnel = f0 + (1.0 - f0) * ((1.0 - cos_theta) ** p_f)
    spec = max(0.0, dot(normal_xy, light_dir)) * fresnel
    return { sample_uv: refract_uv, specular: spec }
```

## Grounded References & Standards
- Snell's Law of Refraction and Schlick's approximation for Fresnel reflectance.
- Signed Distance Field (SDF) bevel normal reconstruction for 2D/2.5D UI shaders.
- W3C SVG Filter Effects (`feDisplacementMap`) and WebGL/GPU fragment shader pipelines.
