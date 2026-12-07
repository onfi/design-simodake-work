# Media: Typophoto Objective Monochrome Integration

`@references/04-page-and-asset-production/media/typophoto-objective-monochrome-integration(luma_contrast=1.25, grid_snap_px=8, type_overlap_pct=20, key_tint_hex="#D92B2B")`

## Intent & Definition
Integrates high-clarity monochrome photography with geometric display typography on a shared structural grid, treating photographic tone and letterforms as co-equal graphic elements. Enforces objective tonal separation and optional single-spot-color accenting without decorative framing.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `luma_contrast` | float | $1.0$–$1.8$ | `1.25` | Linear contrast gain applied to monochrome luminance |
| `grid_snap_px` | pixels | $4$–$16$ | `8` | Base spatial module for aligning photo edges and type baselines |
| `type_overlap_pct` | percentage | $0$–$45$ | `20` | Target proportion of typographic bounding box intersecting photo bounds |
| `key_tint_hex` | sRGB hex | valid hex | `#D92B2B` | Optional single spot-accent color for rules or key glyphs |

## Formula & Procedural Algorithm
RGB channels convert to relative luminance $Y = 0.2126 R + 0.7152 G + 0.0722 B$ and scale around mid-gray:
$$Y' = \text{clamp}\!\left(0.5 + \text{luma\_contrast} \cdot (Y - 0.5),\, 0,\, 1\right)$$
All photo edges and typographic baselines snap to grid step $g = \text{grid\_snap\_px}$ via $p_{\text{snap}} = \text{round}(p / g) \cdot g$, and overlapping glyphs must preserve APCA contrast $|L^c(Y_{\text{type}}, Y'_{\text{bg}})| \ge 60$.

```text
function integrate_typophoto(rgb_image, type_box, luma_contrast, grid_px):
  mono = empty_gray_buffer(rgb_image.width, rgb_image.height)
  for (x, y) in rgb_image:
    Y = 0.2126 * rgb_image[x][y].r + 0.7152 * rgb_image[x][y].g + 0.0722 * rgb_image[x][y].b
    mono[x][y] = clamp(0.5 + luma_contrast * (Y - 0.5), 0.0, 1.0)
  snapped_box = snap_rect_to_grid(type_box, grid_px)
  verify_apca_over_region(snapped_box, mono, min_lc=60)
  return mono, snapped_box
```

## Grounded References & Standards
- **ITU-R BT.709** (standard relative luminance coefficients $0.2126, 0.7152, 0.0722$).
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 60$ for large display typography over imagery).
