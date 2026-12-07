# Emphasis: Contrast Inversion Section Band

`@references/04-page-and-asset-production/emphasis/contrast-inversion-section-band(band_padding_y=64, contrast_floor=90)`

## Intent & Definition
Inverts the polarity of a full-bleed horizontal band (e.g., dark ink surface on a light page, or vice versa) to create an unmistakable visual pause and anchor a primary conversion or announcement block.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `band_padding_y` | `px` | $40\text{–}112$ | `64` | Vertical breathing room inside the inverted band |
| `contrast_floor` | APCA $|L^c|$ | $75\text{–}105$ | `90` | Minimum luminance contrast for inverted body text |

## Formula & Procedural Algorithm
Polarity inversion swaps surface lightness $L_{\text{surface}}$ and foreground lightness $L_{\text{fg}}$ across the perceptual midpoint $L = 0.5$:
$$L_{\text{band}} = 1 - L_{\text{page}}, \quad |L^c(L_{\text{fg}}, L_{\text{band}})| \ge 90$$

```text
function render_contrast_inversion_band(page_bg_L, band_rect, padding_y = 64):
  band_L = (page_bg_L > 0.5) ? 0.14 : 0.96
  fg_L   = (page_bg_L > 0.5) ? 0.96 : 0.14
  fill_rect(band_rect, oklch(band_L, 0.01, h0))
  set_content_padding(band_rect, top = padding_y, bottom = padding_y)
  assert apca_contrast(fg_L, band_L) >= 90
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (Dark/light section contrast for visual rhythm).
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 90$ for inverted polarity readability).
