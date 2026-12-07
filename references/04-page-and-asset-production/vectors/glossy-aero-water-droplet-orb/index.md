# Vector Asset: Glossy Water Droplet Orb

`@references/04-page-and-asset-production/vectors/glossy-aero-water-droplet-orb(radius=80, highlight_angle=315, fresnel_power=2.4, caustic_intensity=0.6)`

## Intent & Definition
A layered translucent vector orb simulating refractive water or glass through a radial subsurface base gradient, an upper specular highlight crescent, and a lower Fresnel caustic rim. Used for tactile badges, glossy avatars, and luminous UI orbs.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `radius` | `px` | `20`–`200` | `80` | Outer radius of the spherical orb |
| `highlight_angle` | degrees | `0`–`360` | `315` | Azimuthal angle of the primary specular light source |
| `fresnel_power` | scalar | `1.2`–`5.0` | `2.4` | Exponent controlling rim-reflection falloff sharpness |
| `caustic_intensity` | ratio | `0.1`–`1.0` | `0.6` | Peak opacity of the lower internal caustic bounce |

## Formula & Procedural Algorithm
Construct the orb in three clipped layers inside `<clipPath id="orb_clip">` of radius $R$:
1. **Refractive Base**: A `<radialGradient>` centered at $(c_x - 0.15 R, c_y + 0.25 R)$ transitioning from luminous core to saturated rim.
2. **Specular Highlight**: An upper ellipse centered at $(c_x + 0.35 R \cos\theta, c_y + 0.35 R \sin\theta)$ with semi-axes $(0.62 R, 0.36 R)$ filled with a vertical white-to-transparent linear gradient.
3. **Fresnel Caustic Rim**: Rim reflectance follows Schlick's approximation $F(\mu) = F_0 + (1 - F_0)(1 - \mu)^p$ where $p = \text{fresnel\_power}$, rendered as an inner crescent arc opposite $\theta$ with peak alpha $\alpha_c = \text{caustic\_intensity}$.

```text
function draw_glossy_orb(cx, cy, R, angle_deg, fresnel_p, caustic_alpha):
  theta = deg_to_rad(angle_deg)
  emit_clip_circle(id="orb_clip", cx, cy, R)
  draw_circle(cx, cy, R, fill="url(#orb_base_grad)")

  hx = cx + 0.35 * R * cos(theta)
  hy = cy + 0.35 * R * sin(theta)
  draw_ellipse(hx, hy, rx=0.62 * R, ry=0.36 * R,
               fill="url(#specular_fade)", clip_path="url(#orb_clip)")

  opp = theta + PI
  draw_crescent_caustic(cx, cy, R * 0.92, opp, opacity=caustic_alpha, power=fresnel_p)
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`<radialGradient>`, `<linearGradient>`, `<ellipse>`, `<clipPath>`).
- **Schlick Fresnel Approximation**, *Angle-Dependent Specular & Rim Reflectance Modeling*.
