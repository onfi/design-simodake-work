# Design System Part: Iconography & Media Kit

`@references/05-export/design-system-parts/iconography-and-media-kit(icon_grid_px=24, stroke_px=1.75)`

## Intent & Definition
- Optional module (`media.html`) documenting SVG icon optical grid ($24\times 24\text{ px}$), stroke weights, illustration style rules, and locked aspect-ratio media framing.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `icon_grid_px` | px | $16, 20, 24$ | `24` | Base icon artboard dimension |
| `stroke_px` | px | $1.25$–$2.25$ | `1.75` | Default icon keyline stroke width |

## Formula & Procedural Algorithm
Icon stroke-to-artboard ratio $r_{\text{stroke}}$ stays consistent across scales:
$$r_{\text{stroke}} = \frac{w_{\text{stroke}}}{D_{\text{grid}}} \approx 0.073, \quad \text{CLS}_{\text{media}} = 0$$

```text
function render_media_kit(icons, media_ratios, grid_px = 24):
  emit_section(data_ds_section = "media-kit", aria_label = "Iconography and Media Kit")
  emit_icon_gallery(icons, grid = grid_px)
  emit_aspect_ratio_specimens(media_ratios)
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* & *CSS Box Sizing Level 4 (`aspect-ratio`)*.
- **ISO 7001**, *Graphical Symbols — Visibility & Reduction Ratios*.
