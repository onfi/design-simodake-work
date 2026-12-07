# Typography: Modular Bitmap Pixel Typeface

`@references/03-detailed-style-definition/typography/modular-bitmap-pixel-typeface(grid_cols=5, grid_rows=7, pixel_scale_px=4)`

## Intent & Definition
Crisp, integer-locked raster-matrix typography constructed on a fixed cell grid ($C \times R$). Designed for retro-computing interfaces, hardware displays, LED signage, and pixel-art aesthetics, strictly enforcing integer pixel scaling to eliminate anti-aliasing blur and subpixel fringing.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `grid_cols` | cells | $3 - 12$ | `5` | Horizontal cell count per standard glyph matrix |
| `grid_rows` | cells | $5 - 16$ | `7` | Vertical cell count per standard glyph matrix |
| `pixel_scale_px` | integer px | $1 - 16$ | `4` | Integer physical pixel size of a single matrix cell |

## Formula & Procedural Algorithm
Given integer cell scale $s = \text{round}(s_{\text{raw}}) \ge 1$ and inter-glyph gap $g_c$ (typically $1$ cell):

$$W_{\text{glyph}} = C \cdot s, \qquad H_{\text{glyph}} = R \cdot s, \qquad A_{\text{advance}} = (C + g_c) \cdot s$$

```text
function quantize_bitmap_glyph_metrics(grid_cols = 5, grid_rows = 7, pixel_scale_px = 4, gap_cols = 1):
  s = max(1, round(pixel_scale_px))
  return {
    cell_px: s,
    glyph_width_px: grid_cols * s,
    glyph_height_px: grid_rows * s,
    advance_px: (grid_cols + gap_cols) * s,
    line_height_px: (grid_rows + 2) * s
  }
```

## Grounded References & Standards
- **Raster Grid & Low-Resolution Matrix Typography** (integer-locked cell quantization and crisp edge rendering).
- **ISO/IEC 14496-22 (OpenType)**, `EBDT` / `EBLC` embedded bitmap glyph metrics.
