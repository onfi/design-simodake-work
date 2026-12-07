# Surface & Elevation: Blind Emboss and Raw Pulp Stock
`@references/03-detailed-style-definition/surfaces-and-elevation/blind-emboss-and-raw-pulp-stock(...)`

## Intent & Definition
Blind emboss and raw pulp stock creates uninked, tactile relief pressed directly into thick, fibrous uncoated paper. Rather than relying on hue or pigment contrast, the form is revealed solely through grazing directional light across a smooth bevel heightfield, paired with visible organic fiber flecks embedded in the substrate.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Relief Depth | $h_{\max}$ | $0.8 - 2.5\,\text{px}$ | Apparent vertical displacement of the die |
| Grazing Elevation | $\theta_L$ | $15^\circ - 35^\circ$ | Low-angle directional light incidence |
| Pulp Fleck Density | $\rho_f$ | $0.02 - 0.08$ | Fraction of surface containing dark/warm fibers |
| Substrate Roughness | $r_s$ | $0.04 - 0.10$ | Micro-tooth luminance variance of cotton pulp |

## Formula & Procedural Algorithm
A heightfield $H(x, y)$ of the embossed die yields surface normals $\vec{n}(x, y)$ shaded by a grazing light vector $\vec{L}$, then modulated by cotton fiber flecks $F_{\text{pulp}}(x, y)$:
$$\vec{n}(x, y) = \frac{\left(-\partial_x H,\, -\partial_y H,\, 1\right)}{\sqrt{(\partial_x H)^2 + (\partial_y H)^2 + 1}}, \quad I_{\text{relief}} = k_a + k_d \max\left(0,\, \vec{n}(x, y) \cdot \vec{L}\right)$$
$$C_{\text{out}}(x, y) = C_{\text{stock}} \cdot I_{\text{relief}}(x, y) - \delta_f F_{\text{pulp}}(x, y)$$

```text
function render_blind_emboss_pulp(height_fn, x, y, light_dir, stock_rgb, rho_f):
    dx = height_fn(x + 1, y) - height_fn(x - 1, y)
    dy = height_fn(x, y + 1) - height_fn(x, y - 1)
    n = normalize(vec3(-dx, -dy, 1.0))
    diffuse = max(0.0, dot(n, normalize(light_dir)))
    shading = 0.88 + 0.24 * diffuse
    fleck = step(1.0 - rho_f, simplex_noise(x * 1.4, y * 1.4)) * 0.08
    tooth = 0.03 * (fbm_noise(x * 0.9, y * 0.9, octaves=3))
    return clamp(stock_rgb * (shading + tooth) - vec3(fleck), 0.0, 1.0)
```

## Grounded References & Standards
- Lambertian Reflectance and Heightfield Normal Perturbation (bump/relief mapping).
- Letterpress blind debossing/embossing mechanics on high-grammage cotton rag stock.
- WCAG 2.2 Non-text Contrast SC 1.4.11: Reserve blind embossing for decorative/secondary textures rather than sole interactive affordances.
