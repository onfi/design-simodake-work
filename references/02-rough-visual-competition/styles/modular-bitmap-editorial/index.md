# Style Deep-Dive: Modular Bitmap Editorial

`@references/02-rough-visual-competition/styles/modular-bitmap-editorial(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.28, Radius: 0px, Border: 1px pixel-step, Shadow: 0px, Chroma: 0.14, TypeRatio: 1.333, Media: 0.30, Motion: 0.35)`
- Crisp low-resolution grid aesthetic built around custom stepped bitmap letterforms, visible pixel-matrix structures, dot-matrix backdrops, and disciplined modular editorial columns. Ideal for electronic music labels, digital-craft publications, and retro-computing showcases.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/modular-bitmap-pixel-typeface`, `@references/03-detailed-style-definition/spacing-and-grid-systems/twelve-column-swiss-modular`, `@references/03-detailed-style-definition/color-systems/monochrome-plus-single-signal`, `@references/03-detailed-style-definition/surfaces-and-elevation/flat-hairline-border-system`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`, `@references/04-page-and-asset-production/illustrations/pixel-art-retro-sprites`, `@references/04-page-and-asset-production/vectors/dot-matrix-and-crosshair-backdrop`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#f2d024`, `sub=#e03c31`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $60$–$105$ | `75` | Minimum luminance contrast for bitmap glyphs and matrix rules |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (pixel-aligned `0px` corners) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho` (`partition_mode=modular` quantized to integer multiples of base pixel quantum $q$): `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=modular)`; column structure via `@references/03-detailed-style-definition/spacing-and-grid-systems/twelve-column-swiss-modular`; modular grid placement via `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`. Visibility: `visible rule` (`1px` pixel-step borders) and `gap`. |
| **Fill** | Dominant face is `pattern` (dot-matrix backdrop) or `void`; supporting faces are `type only` (stepped bitmap letterforms) and `photo` (pixel-art sprites). `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=pattern_hatch, edge_mode=rule_hairline, adjacency_mode=shared_unified)`. Palette discipline via `@references/03-detailed-style-definition/color-systems/monochrome-plus-single-signal`. |
| **Face Relations** | *Adjacent*: Boundary = `rule` (`1px` pixel-step border) or `gap`; Difference = `shared` (blocks sit on a unified dot-matrix ground); Alternation, Junction: Not specified. *Non-adjacent*: Dominance = dot-matrix ground by area; Echo = integer pixel-quantum snapping repeats across glyphs, sprites, and rules; Balance, Depth order: Not specified. |

## Formula & Procedural Algorithm
All glyph sizes, spacing, and strokes snap to integer multiples of the base pixel quantum $q$:
$$x, y, w, h \in \{k \cdot q \mid k \in \mathbb{Z}^+\}, \quad q \in \{2\text{ px}, 4\text{ px}, 8\text{ px}\}$$

```text
function render_bitmap_editorial(blocks, quantum = 4):
  draw_dot_matrix_grid(step = quantum * 4, opacity = 0.15)
  for b in blocks:
    snapped_x = round(b.x / quantum) * quantum
    snapped_y = round(b.y / quantum) * quantum
    render_pixel_type(b.title, x = snapped_x, y = snapped_y, antialias = false)
```

## Grounded References & Standards
- **Early Digital Type Foundry & Modular Editorial Traditions**, *Coarse-Matrix Glyph Construction & Pixel-Snapped Grids*.
- **W3C**, *WCAG 2.2 AA* (high-contrast body copy paired with bitmap display headers).
