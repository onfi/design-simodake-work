# Style Deep-Dive: Layered Digital New Wave

`@references/02-rough-visual-competition/styles/layered-digital-new-wave(contrast_floor=70, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.18, Radius: 0px, Border: 1px stepped pixel, Shadow: 4px layered, Chroma: 0.26, TypeRatio: 1.500, Media: 0.55, Motion: 0.55)`
- Early desktop-publishing spatial hybrid merging bitmapped icons, translucent overlapping planes, diagonal typographic vectors, and multi-plate digital compositing in a depth-stacked Z-space. Ideal for media-art retrospectives, digital design studios, and experimental web publications.
- **Recommended Phase 3/4 Companions**: `@references/04-page-and-asset-production/vectors/retro-os-pixel-icon-16px`, `@references/03-detailed-style-definition/color-systems/duotone-halftone-overprint-ink`, `@references/03-detailed-style-definition/typography/stepped-and-tilted-baseline-type`, `@references/03-detailed-style-definition/surfaces-and-elevation/multi-plate-misregistered-overprint`, `@references/04-page-and-asset-production/layouts/expressive-spatial-layered`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#ff3b9a`, `sub=#00b8e6`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $60$–$100$ | `70` | Minimum luminance contrast for overlapping text planes |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (digital new wave uses crisp `0px` planes) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `nest` with `diag`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=nest)`; planes float off any regular grid, type and plane edges may run at non-right angles, and stepped (stair-shaped) edges and cut-outs are allowed. Offsets and overlap ratios via `@references/04-page-and-asset-production/layouts/expressive-spatial-layered` and `@references/03-detailed-style-definition/spacing-and-grid-systems/broken-deconstructed-overlap-grid`. Cut visibility: Not specified. |
| **Fill** | Planes carry `photo` (low-resolution video stills, found photographs, bitmapped type treated as image) or `pattern` (halftone dots and screens used as graphic elements); bright and fluorescent `solid field` accents. `@references/03-detailed-style-definition/color-systems/duotone-halftone-overprint-ink`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=photo_clip)`, `@references/03-detailed-style-definition/surfaces-and-elevation/multi-plate-misregistered-overprint`. |
| **Face Relations** | *Adjacent*: Boundary = `overlap`; text and graphic planes are stacked and interleaved rather than butted. Difference = `distinct`, by deliberately pairing unlike textures and resolutions on neighbouring planes. Translucent versus opaque overlap: Not specified. *Non-adjacent*: Depth order is made legible by drop shadows that lift planes off the ground; which plane sits above: Not specified. Dominance, Echo, Balance: Not specified. |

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
- **Design-history accounts of 1980s digital New Wave typography (encyclopedia entries, 1991 and 2019 designer interviews, 2014 essay on reworking the modernist grid)**, *departure from the grid, non-right-angle type, stepped forms, layered and interleaved text, halftone screens as form, drop shadows for depth, juxtaposed textures and resolutions*.
