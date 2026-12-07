# Media: Halftone and Dithered Bitmap Treatment

`@references/04-page-and-asset-production/media/halftone-and-dithered-bitmap-treatment(mode="floyd-steinberg", cell_size_px=6, ink_hex="#111111", paper_hex="#F7F4EB")`

## Intent & Definition
Converts continuous-tone photographs into tactile 1-bit or low-bit-depth dot matrices using ordered halftone screens or error-diffusion dithering. Evokes archival printmaking, zine reproduction, and low-bandwidth bitmap aesthetics with crisp binary edges.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `mode` | enum | `"halftone-dot"`, `"bayer-4x4"`, `"floyd-steinberg"` | `"floyd-steinberg"` | Quantization and spatial pattern algorithm |
| `cell_size_px` | pixels | $2$–$16$ | `6` | Screen cell pitch for halftone dot or Bayer matrix |
| `ink_hex` | sRGB hex | valid hex | `#111111` | Foreground binary ink color |
| `paper_hex` | sRGB hex | valid hex | `#F7F4EB` | Background binary paper color |

## Formula & Procedural Algorithm
For Floyd–Steinberg error diffusion, each pixel's quantized value $q(x, y) \in \{0, 1\}$ produces quantization error $e = Y(x, y) - q(x, y)$ distributed to neighbors:
$$e \cdot \frac{1}{16} \begin{bmatrix} - & * & 7 \\ 3 & 5 & 1 \end{bmatrix}$$
For circular halftone screens of cell pitch $P$, dot radius $r$ at normalized luminance $Y \in [0, 1]$ is:
$$r = \frac{P}{\sqrt{2}} \sqrt{1 - Y}$$

```text
function dither_floyd_steinberg(luma_grid, width, height):
  for y in 0 .. height - 1:
    for x in 0 .. width - 1:
      old_val = luma_grid[y][x]
      new_val = 1.0 if old_val >= 0.5 else 0.0
      luma_grid[y][x] = new_val
      err = old_val - new_val
      if x + 1 < width:                    luma_grid[y][x + 1]     += err * (7 / 16)
      if x - 1 >= 0 and y + 1 < height:    luma_grid[y + 1][x - 1] += err * (3 / 16)
      if y + 1 < height:                   luma_grid[y + 1][x]     += err * (5 / 16)
      if x + 1 < width and y + 1 < height: luma_grid[y + 1][x + 1] += err * (1 / 16)
  return luma_grid
```

## Grounded References & Standards
- **Floyd, R. W. & Steinberg, L. (1976)**, *An Adaptive Algorithm for Spatial Greyscale*, Proceedings of the SID.
- **Bayer, B. E. (1973)**, *An Optimum Method for Two-Level Rendition of Continuous-Tone Pictures*.
