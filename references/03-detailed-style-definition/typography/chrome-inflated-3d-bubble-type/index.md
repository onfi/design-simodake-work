# Typography: Chrome Inflated 3D Bubble Type

`@references/03-detailed-style-definition/typography/chrome-inflated-3d-bubble-type(bevel_depth=0.35, specular_exponent=48, env_contrast=0.85)`

## Intent & Definition
Volumetric, pillowed display typography with metallic specular highlights and high-contrast horizon reflections. Computes a smooth interior elevation profile from glyph signed distance fields (SDF) to render rounded 3D inflation, crisp rim highlights, and liquid-chrome tonal gradients.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `bevel_depth` | normalized radius | $0.15 - 0.60$ | `0.35` | Normalized dome height relative to stroke half-width |
| `specular_exponent` | shininess $p$ | $16 - 128$ | `48` | Blinn-Phong specular exponent controlling highlight tightness |
| `env_contrast` | normalized | $0.50 - 1.00$ | `0.85` | Dynamic range of the synthetic chrome horizon reflection |

## Formula & Procedural Algorithm
Given interior signed distance $d \in [0, R]$ and dome radius $R$:

$$h(d) = \beta_{\text{bevel}} \cdot \sqrt{\max\!\big(0,\ R^2 - (R - d)^2\big)}, \qquad I = k_d(\mathbf{n}\cdot\mathbf{l}) + c_{\text{env}} \cdot (\mathbf{n}\cdot\mathbf{h})^p$$

```text
function compute_inflated_chrome_shading(sdf_dist, max_radius, bevel_depth = 0.35, specular_exponent = 48, env_contrast = 0.85):
  d = clamp(sdf_dist, 0.0, max_radius)
  height = bevel_depth * sqrt(max(0.0, (max_radius ** 2) - ((max_radius - d) ** 2)))
  normal = normalize_gradient(height)
  diffuse = max(0.0, dot(normal, LIGHT_DIR))
  specular = env_contrast * (max(0.0, dot(normal, HALF_VEC)) ** specular_exponent)
  horizon_band = env_contrast * (0.5 + 0.5 * sin(normal.y * PI * 2.0))
  return { height: round(height, 3), luminance: clamp(round(0.25 * diffuse + 0.55 * horizon_band + specular, 3), 0.0, 1.0) }
```

## Grounded References & Standards
- **Signed Distance Field (SDF) Typography & Blinn-Phong Shading** (spherical inflation profiles and metallic reflection mapping).
- **W3C**, *WCAG 2.2* / *APCA* (outline or drop-shadow separation to maintain legibility over complex backgrounds).
