# Style Deep-Dive: Layered Digital New Wave

`@references/02-rough-visual-competition/styles/layered-digital-new-wave(contrast_floor=70, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.18, Radius: 0px, Border: 1px stepped pixel, Shadow: 4px layered, Chroma: 0.26, TypeRatio: 1.500, Media: 0.55, Motion: 0.55)`
- Early desktop-publishing spatial hybrid merging bitmapped icons, translucent overlapping planes, diagonal typographic vectors, and multi-plate digital compositing in a depth-stacked Z-space. Ideal for media-art retrospectives, digital design studios, and experimental web publications.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/spacing-and-grid-systems/broken-deconstructed-overlap-grid`, `@references/03-detailed-style-definition/surfaces-and-elevation/multi-plate-misregistered-overprint`, `@references/04-page-and-asset-production/vectors/retro-os-pixel-icon-16px`, `@references/04-page-and-asset-production/layouts/expressive-spatial-layered`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $60$–$100$ | `70` | Minimum luminance contrast for overlapping text planes |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (digital new wave uses crisp `0px` planes) |

## Formula & Procedural Algorithm
Z-plane compositing distributes $N$ layers across discrete depth tiers $z_k$ with bounded translucent overlap $\alpha_k$:
$$z_k \in \{1, 2, 3, 4\}, \quad \alpha_k \in [0.75, 1.00], \quad \text{OverlapArea} \le 0.30 \cdot \text{Area}(L_k)$$

```text
function compose_digital_new_wave(layers):
  sort_by_z(layers)
  for k, layer in enumerate(layers):
    offset = (k * 14, k * -10)
    draw_plane(layer, z = k + 1, offset = offset, alpha = 0.90)
    if layer.has_pixel_icon:
      draw_16px_bitmap_glyph(layer.icon, crisp_edges = true)
```

## Grounded References & Standards
- **Early Desktop-Publishing & Digital New Wave**, *Z-Axis Collage & Hybrid Bitmap/Vector Compositing*.
- **W3C**, *WCAG 2.2 AA* (non-occluded readable planes).
