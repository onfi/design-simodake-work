# Illustration: Pixel-Art Retro Sprites

`@references/04-page-and-asset-production/illustrations/pixel-art-retro-sprites(scale_factor=1.0, contrast_floor=75, grid_resolution=32)`

## Intent & Definition
Discrete, integer-grid bitmap or SVG-rect artwork rendered with nearest-neighbor crispness, indexed color palettes, and intentional dithering. Suited for developer tools, playful badges, and nostalgic interactive experiences.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $1.0\text{–}8.0$ | `1.0` | Integer pixel-upscaling multiplier |
| `contrast_floor` | APCA $|L^c|$ | $45\text{–}105$ | `75` | Minimum luminance contrast floor |
| `grid_resolution` | px | $16\text{–}64$ | `32` | Native logical pixel grid width/height |

## Formula & Procedural Algorithm
Each logical pixel $(i, j) \in [0, R)^2$ maps to an integer-aligned rectangle at $(i \cdot s, j \cdot s)$ of size $s \times s$ where $s = \lfloor \text{scale\_factor} \rfloor$, with ordered Bayer $2\times 2$ dithering $M_2 = \frac{1}{4}\begin{pmatrix} 0 & 2 \\ 3 & 1 \end{pmatrix}$ for tonal transitions.

```text
function render_pixel_sprite(bitmap, palette, scale_factor):
  s = max(1, floor(scale_factor))
  for y in 0 .. bitmap.height - 1:
    for x in 0 .. bitmap.width - 1:
      color_idx = bitmap.sample(x, y)
      if color_idx != TRANSPARENT:
        draw_rect(x * s, y * s, s, s, fill = palette[color_idx], crisp = true)
```

## Grounded References & Standards
- **W3C**, *CSS Images Module Level 3* (`image-rendering: pixelated`) & *SVG 2* (`shape-rendering="crispEdges"`).
- **Bayer (1973)**, *An optimum method for two-level rendition of continuous-tone pictures* (ordered dithering).
