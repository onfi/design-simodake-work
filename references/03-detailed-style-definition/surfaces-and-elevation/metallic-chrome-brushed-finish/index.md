# Surface & Elevation: Metallic Chrome Brushed Finish
`@references/03-detailed-style-definition/surfaces-and-elevation/metallic-chrome-brushed-finish(...)`

## Intent & Definition
Metallic chrome brushed finish simulates anisotropic machined metal surfaces—such as brushed aluminum, stainless steel, or polished chrome—using multi-stop linear/conic gradients paired with directional micro-streaks and sharp specular bevels.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Anisotropy Stretch | $k_{\text{aniso}}$ | $20:1 - 80:1$ | Aspect ratio of directional brush grain |
| Specular Band Count | $N_{\text{bands}}$ | $5 - 9$ | Alternating bright/dark reflection stops |
| Base Reflectance | $R_0$ | $0.65 - 0.92$ | High metallic albedo / reflectance |
| Bevel Highlight | $\alpha_{\text{bevel}}$ | $0.40 - 0.75$ | Crisp top-edge metallic catchlight |

## Formula & Procedural Algorithm
Anisotropic brushed grain $G(x, y)$ stretches noise along the brush angle $\theta_b$, while the metallic reflection profile $M(t)$ oscillates across normalized coordinate $t \in [0, 1]$:
$$M(t) = R_0 + \sum_{j=1}^{N_{\text{bands}}} A_j \exp\left(-\frac{(t - t_j)^2}{2 w_j^2}\right)$$

```text
function sample_brushed_chrome(uv, brush_angle, aniso_stretch, stops):
    rotated_uv = rotate_2d(uv, -brush_angle)
    streak = value_noise(rotated_uv.x * 2.0, rotated_uv.y * 2.0 * aniso_stretch)
    grad_color = sample_multi_stop_gradient(stops, uv.x + 0.04 * streak)
    return grad_color
```

## Grounded References & Standards
- Ward / GGX Anisotropic Microfacet BRDF for brushed metallic reflection.
- W3C CSS Images Module Level 3/4 (`linear-gradient` and `conic-gradient` multi-stop specular bands).
- CIE metallic reflectance profiles (high specular, near-zero diffuse component).
