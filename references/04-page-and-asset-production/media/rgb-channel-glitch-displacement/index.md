# Media: RGB Channel Glitch Displacement

`@references/04-page-and-asset-production/media/rgb-channel-glitch-displacement(channel_shift_px=6, slice_count=8, slice_max_shift_px=24, scanline_opacity=0.12)`

## Intent & Definition
Separates red, green, and blue color channels with lateral chromatic offset and applies horizontal scanline-band displacements to evoke signal corruption or analog video tracking artifacts. Adds kinetic digital tension while preserving underlying subject legibility.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `channel_shift_px` | pixels | $1$–$18$ | `6` | Horizontal separation between R and B channels relative to G |
| `slice_count` | integer | $0$–$24$ | `8` | Number of horizontal tear bands displaced laterally |
| `slice_max_shift_px` | pixels | $4$–$64$ | `24` | Maximum horizontal displacement of a torn scanline band |
| `scanline_opacity` | normalized float | $0.0$–$0.35$ | `0.12` | Alternating row darkening intensity for raster scanline texture |

## Formula & Procedural Algorithm
For pixel $(x, y)$ with piecewise-constant band offset $s(y)$ and channel shift $\Delta_x = \text{channel\_shift\_px}$:
$$I_{\text{out}}(x, y) = \big(R(x + \Delta_x + s(y),\, y),\; G(x + s(y),\, y),\; B(x - \Delta_x + s(y),\, y)\big) \cdot \big(1 - \alpha_{\text{scan}} \cdot (y \bmod 2)\big)$$
Coordinates are clamped to $[0, W - 1]$ to avoid boundary wrap artifacts.

```text
function rgb_glitch_displace(img, width, height, ch_shift, slices, scan_op):
  out = empty_rgb(width, height)
  band_offsets = generate_slice_offsets(height, slices)
  for y in 0 .. height - 1:
    s = band_offsets[y]
    scan = 1.0 - scan_op * (y % 2)
    for x in 0 .. width - 1:
      r = img[clamp(x + ch_shift + s, 0, width - 1)][y].r
      g = img[clamp(x + s, 0, width - 1)][y].g
      b = img[clamp(x - ch_shift + s, 0, width - 1)][y].b
      out[x][y] = (r * scan, g * scan, b * scan)
  return out
```

## Grounded References & Standards
- **ITU-R BT.601 / BT.709** (raster scanline geometry and RGB channel sampling).
- **W3C Filter Effects Module Level 1** (`feOffset` and `feColorMatrix` channel isolation).
