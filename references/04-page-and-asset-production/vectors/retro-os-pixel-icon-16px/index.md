# Vector Asset: Classic Desktop OS 16px Pixel Icon

`@references/04-page-and-asset-production/vectors/retro-os-pixel-icon-16px(grid_size=16, pixel_scale=2, bevel_highlight=1, shadow_offset=1)`

## Intent & Definition
A deterministic, integer-snapped $16 \times 16$ pixel-art vector icon with run-length-merged rectangles and 1-pixel directional bevel shading. Preserves razor-sharp nostalgic bitmap aesthetics at any display DPI without raster blur.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `grid_size` | `px` | `12`–`32` | `16` | Logical pixel matrix dimension ($N \times N$) |
| `pixel_scale` | multiplier | `1`–`8` | `2` | Integer scaling factor for output coordinates |
| `bevel_highlight` | boolean | `0` or `1` | `1` | Adds 1-pixel top-left highlight and bottom-right shadow edges |
| `shadow_offset` | `px` | `0`–`2` | `1` | Logical pixel offset for drop-shadow silhouette |

## Formula & Procedural Algorithm
Represent the icon as an integer matrix $M \in \{0, 1, \dots, C\}^{N \times N}$ where $0$ is transparent. To minimize SVG DOM node count, compress each row $y$ into maximal horizontal run-length spans $(x_0, y, w, c)$ where $M[y, x] = c$ for $x \in [x_0, x_0 + w)$. Set `shape-rendering="crispEdges"` on the root `<svg>` to disable anti-aliasing subpixel bleed. When `bevel_highlight=1`, classify top-left exposed edges ($M[y-1, x] = 0$ or $M[y, x-1] = 0$) as highlight tone and bottom-right exposed edges as shadow tone.

```text
function emit_pixel_icon(matrix, N, scale, bevel):
  for y in range(N):
    x = 0
    while x < N:
      c = matrix[y][x]
      if c == 0:
        x += 1; continue
      run = 1
      while x + run < N and matrix[y][x + run] == c:
        run += 1
      draw_rect(x * scale, y * scale, run * scale, scale, fill=palette[c])
      x += run
  if bevel:
    emit_exposed_edge_bevels(matrix, N, scale)
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`shape-rendering="crispEdges"`, `<rect>` integer coordinates).
- **Run-Length Encoding (RLE)**, *Scanline Span Merging for Compact Vectorized Bitmap Output*.
