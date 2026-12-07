# Illustration: Clay 3D Soft-Rendered Objects

`@references/04-page-and-asset-production/illustrations/clay-3d-soft-rendered-objects(scale_factor=1.0, contrast_floor=75, subsurface_radius=0.35)`

## Intent & Definition
Tactile, matte-finished 3D primitives with rounded bevels, soft global illumination, and subtle subsurface scattering that evoke sculpted polymer clay. Effective for friendly product hero visuals, tactile UI metaphors, and approachable hardware concepts.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5\text{–}2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45\text{–}105$ | `75` | Minimum luminance contrast floor |
| `subsurface_radius` | normalized | $0.1\text{–}0.8$ | `0.35` | Softness of light diffusion beneath the matte surface |

## Formula & Procedural Algorithm
Shading combines a soft Lambertian diffuse term with a wrapped subsurface approximation $I_{\text{sss}} = \max\left(0, \frac{\mathbf{N}\cdot\mathbf{L} + w_s}{1 + w_s}\right)$ where $w_s$ is `subsurface_radius`, plus ambient occlusion $A_o$ in crevices.

```text
function shade_clay_object(normal, light_dir, base_color, subsurface_radius):
  ndotl = dot(normal, light_dir)
  wrap = max(0.0, (ndotl + subsurface_radius) / (1.0 + subsurface_radius))
  ao = sample_ambient_occlusion(normal)
  return base_color * (0.25 + 0.75 * wrap) * ao
```

## Grounded References & Standards
- **W3C**, *CSS Color Module Level 4* (perceptual `oklch` highlight/shadow ramps).
- **Pixar / Burley (2012)**, *Physically-Based Shading* (matte roughness and wrapped diffuse/subsurface approximation).
