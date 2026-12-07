# Illustration: Cut-Paper Layered Diorama

`@references/04-page-and-asset-production/illustrations/cut-paper-layered-diorama(scale_factor=1.0, contrast_floor=75, layer_depth=5)`

## Intent & Definition
Stacked, die-cut paper planes separated by physical z-depth offsets and soft directional cast shadows. Creates tangible depth and atmospheric perspective for storytelling banners, environmental scenes, and editorial covers.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5\text{–}2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45\text{–}105$ | `75` | Minimum luminance contrast floor |
| `layer_depth` | layers | $3\text{–}9$ | `5` | Number of discrete stacked paper planes |

## Formula & Procedural Algorithm
For layer index $k \in \{0, \dots, N-1\}$ from back to front, shadow offset $\Delta_k = (k \cdot \delta_x, k \cdot \delta_y)$ and blur radius $\sigma_k = \sigma_0 \cdot (1 + 0.25k)$ model elevation above the backing plane.

```text
function render_cut_paper(layers, shadow_dir, palette):
  for k, layer in enumerate(layers):
    offset = shadow_dir * (k * 2.5)
    blur = 3.0 + k * 1.2
    draw_drop_shadow(layer.silhouette, offset = offset, blur = blur, opacity = 0.22)
    draw_path(layer.silhouette, fill = palette.step(k))
```

## Grounded References & Standards
- **W3C**, *Filter Effects Module Level 1* (`feDropShadow`, `feGaussianBlur`, `feOffset`).
- **Lotte Reiniger (1926)**, silhouette & multi-plane cut-paper staging principles.
