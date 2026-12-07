# Surface & Elevation: Multi-Layer Ambient Shadow
`@references/03-detailed-style-definition/surfaces-and-elevation/multi-layer-ambient-shadow(...)`

## Intent & Definition
Multi-layer ambient shadow simulates physically plausible elevation by stacking multiple soft, progressively expanding shadow layers. Rather than a single harsh blur, it combines a tight contact shadow (ambient occlusion) with wide, low-opacity directional penumbras to convey smooth height above the canvas.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Elevation Level | $z$ | $1 - 24\,\text{dp}$ | Logical height above base plane |
| Layer Count | $N$ | $3 - 6$ | Number of stacked shadow layers |
| Base Y-Offset | $y_0$ | $1 - 2\,\text{px}$ | Initial vertical displacement |
| Blur Growth Factor | $k_b$ | $1.8 - 2.2$ | Exponential blur radius multiplier per layer |
| Layer Opacity | $\alpha_i$ | $0.02 - 0.14$ | Decreasing alpha per expanding layer |

## Formula & Procedural Algorithm
For layer index $i \in \{0, 1, \dots, N-1\}$ at elevation $z$, vertical offset $y_i$, blur radius $\sigma_i$, and opacity $\alpha_i$ follow geometric progression:
$$y_i = y_0 \cdot 2^i \cdot \left(\frac{z}{z_{\text{ref}}}\right), \quad \sigma_i = \sigma_0 \cdot k_b^i \cdot \left(\frac{z}{z_{\text{ref}}}\right)$$
$$\alpha_i = \frac{\alpha_{\text{total}}}{N} \cdot \left(1 - \frac{i}{N + 1}\right)$$

```text
function build_ambient_shadow_stack(elevation_z, n_layers, y0, sigma0, k_b, alpha_total):
    layers = []
    scale = elevation_z / 4.0
    for i in range(0, n_layers):
        y_i = y0 * (2 ** i) * scale
        blur_i = sigma0 * (k_b ** i) * scale
        alpha_i = (alpha_total / n_layers) * (1.0 - i / (n_layers + 1.0))
        layers.append({ x: 0, y: y_i, blur: blur_i, spread: 0, alpha: alpha_i })
    return layers
```

## Grounded References & Standards
- Physically Based Rendering (PBR) area-light penumbra approximation via Gaussian kernel summation.
- W3C CSS Backgrounds and Borders Module Level 3 (`box-shadow` multi-layer compositing).
- Porter-Duff `source-over` alpha compositing for stacked translucent layers.
