# Illustration Deep-Dive: Stencil Print & Mixed-Media Collage

`@references/04-page-and-asset-production/illustrations/stencil-print-and-collage(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function render_stencil_overprint_layer(shape, spot_color, dx = 2, dy = -1):
  draw_halftone(shape, fill = spot_color, offset = (dx, dy), blend = "multiply")
```

## Grounded References & Standards
- **Ken Perlin (1985)** / **W3C Filter Effects**, procedural paper grain & halftone thresholding.
- **ISO 12647-2**, screen-angle separation ($30^\circ$ offset) to avoid moiré.
