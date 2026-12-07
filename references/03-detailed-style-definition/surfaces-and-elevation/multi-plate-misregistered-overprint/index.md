# Surface & Elevation: Multi-Plate Misregistered Overprint
`@references/03-detailed-style-definition/surfaces-and-elevation/multi-plate-misregistered-overprint(...)`

## Intent & Definition
Multi-plate misregistered overprint emulates analog spot-color stencil or offset printing where individual ink plates are slightly misaligned. Each color channel or spot plate is displaced by a small translation vector and composited subtractively, creating authentic chromatic edge fringes and rich tertiary overlap tones.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Plate Count | $N_{\text{plates}}$ | $2 - 4$ | Number of independent spot-color ink passes |
| Offset Magnitude | $\|\vec{\Delta}_i\|$ | $1.5 - 6.0\,\text{px}$ | Translation distance per misaligned plate |
| Ink Density | $\alpha_i$ | $0.75 - 0.95$ | Translucent pigment coverage of each pass |
| Paper White | $C_{\text{paper}}$ | $92\% - 98\%$ | Uncoated substrate lightness before ink |

## Formula & Procedural Algorithm
Each ink plate $P_i$ with spot color $C_i$ is sampled at offset coordinates $(x - \Delta x_i, y - \Delta y_i)$ and combined via subtractive overprint multiplication over paper stock $C_{\text{paper}}$:
$$C_{\text{out}}(x, y) = C_{\text{paper}} \odot \prod_{i=1}^{N_{\text{plates}}} \left(1 - \alpha_i \, P_i(x - \Delta x_i, y - \Delta y_i) \left(1 - C_i\right)\right)$$

```text
function render_misregistered_overprint(plates, x, y, paper_rgb):
    result = paper_rgb
    for plate in plates:
        coverage = sample_plate_mask(plate.mask, x - plate.dx, y - plate.dy)
        ink_filter = 1.0 - plate.alpha * coverage * (vec3(1.0) - plate.ink_rgb)
        result = result * ink_filter
    return clamp(result, 0.0, 1.0)
```

## Grounded References & Standards
- Subtractive Color Mixing & Kubelka-Munk pigment overprint theory.
- W3C Compositing and Blending Level 1 (`multiply` and `mix-blend-mode` for spot-color layering).
- Registration tolerance mechanics in multi-drum stencil and offset lithography.
