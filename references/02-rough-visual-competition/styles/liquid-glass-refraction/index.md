# Style Deep-Dive: Liquid Glass Refraction

`@references/02-rough-visual-competition/styles/liquid-glass-refraction(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.36, Radius: 24px, Border: 1px specular, Shadow: 24px, Chroma: 0.18, TypeRatio: 1.250, Media: 0.40, Motion: 0.55)`
- Evolves frosted glassmorphism into fluid specular highlights, subtle refractive edge distortion, and dynamic light caustics over vivid backdrops. Ideal for flagship tech/OS showcases and spatial product launches.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.5$–$2.0$ | `1.0` | Multiplier applied to the `24px` pill/card radius |

## Formula & Procedural Algorithm
Refractive edge highlight and backdrop blur cap ($\sigma \in [14, 28]\text{ px}$, $\le 3$ simultaneous layers for GPU budget):
$$\sigma_{\text{blur}} \in [14, 28]\text{ px}, \quad \alpha_{\text{scrim}} \ge 0.52 \text{ s.t. } |L^c| \ge 75$$

```text
function render_liquid_glass(x, y, w, h, blur_sigma = 20, specular_angle = 135):
  assert 14 <= blur_sigma <= 28
  backdrop_blur(x, y, w, h, sigma = blur_sigma)
  draw_rect(x, y, w, h, fill = oklch(0.98, 0.01, 240, 0.56), radius = 24)
  draw_specular_rim(x, y, w, h, angle = specular_angle, alpha = 0.45)
```

## Grounded References & Standards
- **Awwwards (2025–2026)** & **Refractive Translucent Surface Systems**, *Dynamic Refractive Surface Aesthetics*.
- **Andrew Somers / Myndex**, *APCA* contrast over variable backdrops.
