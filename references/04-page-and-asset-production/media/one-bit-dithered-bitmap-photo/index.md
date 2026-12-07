# Media: One-Bit Dithered Bitmap Photo

`@references/04-page-and-asset-production/media/one-bit-dithered-bitmap-photo(algorithm="atkinson", scale_factor=2, ink_hex="#0E0E0E", paper_hex="#F5F3EE")`

## Intent & Definition
Reduces photographic imagery to strict 1-bit-per-pixel binary bitmaps at upscaled integer pixel-grid resolution using error-diffusion kernels or ordered threshold matrices. Preserves crisp micro-detail and nearest-neighbor pixel geometry without anti-aliasing.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `algorithm` | enum | `"atkinson"`, `"floyd-steinberg"`, `"bayer-8x8"` | `"atkinson"` | Spatial quantization kernel |
| `scale_factor` | integer | $1$–$4$ | `2` | Nearest-neighbor integer pixel upscaling factor |
| `ink_hex` | sRGB hex | valid hex | `#0E0E0E` | Binary foreground ink color |
| `paper_hex` | sRGB hex | valid hex | `#F5F3EE` | Binary background paper color |

## Formula & Procedural Algorithm
Atkinson dithering quantizes $Y(x,y)$ to $q(x,y) \in \{0, 1\}$ and diffuses $\frac{6}{8} = \frac{3}{4}$ of the error $e = Y(x,y) - q(x,y)$ across six neighbors (discarding $\frac{1}{4}$ to heighten highlight/shadow crispness):
$$e \cdot \frac{1}{8} \begin{bmatrix} - & * & 1 & 1 \\ 1 & 1 & 1 & - \\ - & 1 & - & - \end{bmatrix}$$
Output pixels are upscaled via nearest-neighbor sampling $(x, y) \mapsto (\lfloor x / k \rfloor, \lfloor y / k \rfloor)$ for `scale_factor` $k$.

```text
function atkinson_one_bit(luma_grid, width, height, scale_k):
  offsets = [(1,0), (2,0), (-1,1), (0,1), (1,1), (0,2)]
  for y in 0 .. height - 1:
    for x in 0 .. width - 1:
      old_v = luma_grid[y][x]
      new_v = 1.0 if old_v >= 0.5 else 0.0
      luma_grid[y][x] = new_v
      err = (old_v - new_v) / 8.0
      for (dx, dy) in offsets:
        if 0 <= x + dx < width and 0 <= y + dy < height:
          luma_grid[y + dy][x + dx] += err
  return nearest_neighbor_upscale(luma_grid, scale_k)
```

## Grounded References & Standards
- **Ulichney, R. (1987)**, *Digital Halftoning*, MIT Press (1-bit error-diffusion and ordered dither theory).
- **W3C CSS Images Module Level 4** (`image-rendering: pixelated` nearest-neighbor scaling).
