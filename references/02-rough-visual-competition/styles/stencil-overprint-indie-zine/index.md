# Style Deep-Dive: Stencil Overprint Indie Zine

`@references/02-rough-visual-competition/styles/stencil-overprint-indie-zine(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.22, Radius: 0px, Border: 2px dashed, Shadow: 3px offset, Chroma: 0.25, TypeRatio: 1.414, Media: 0.45, Motion: 0.20)`
- Raw stencil duplicator and photocopied indie zine aesthetic featuring halftone grain, misaligned CMYK/spot-ink overprint layers, cut-and-paste collage edges, and distressed stencil or typewriter typography.
- **Recommended Phase 3/4 Companions**: `@references/04-page-and-asset-production/vectors/fractal-noise-paper-grain-filter`, `@references/03-detailed-style-definition/color-systems/duotone-stencil-overprint`, `@references/03-detailed-style-definition/typography/ransom-cutout-mixed-font`, `@references/03-detailed-style-definition/surfaces-and-elevation/multi-plate-misregistered-overprint`, `@references/04-page-and-asset-production/layouts/dada-anti-grid-cutout-layout`, `@references/04-page-and-asset-production/motion-and-interaction/staggered-cascade-entrance`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#ff48b0`, `sub=#0078bf`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum luminance contrast for overprinted ink layers |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (cut-paper zines favor `0px`) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `nest`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=nest, partition_mode=dominant)`; cut-and-paste rectangular collage plates (`0px` radius) with `2px` dashed `visible rule` borders or cut-paper `color-field edge`s, offset in misaligned spot-ink layers. Partition ratios via `@references/04-page-and-asset-production/layouts/dada-anti-grid-cutout-layout`. |
| **Fill** | Dominant face = `void` (grainy paper ground); supporting faces = `pattern` (halftone grain) and `solid field` or `photo` plates rendered in misaligned CMYK/spot-ink multiply overprint layers with distressed stencil `type only`. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=pattern_hatch, edge_mode=none, adjacency_mode=strict_distinct)`, `@references/03-detailed-style-definition/color-systems/duotone-stencil-overprint`. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (misregistered spot-ink plates overprint with multiply blending) or `rule` (`2px` dashed cut-line with `3px` offset shadow). Difference = `distinct` (contrasting spot-ink plates). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = grainy paper ground and overlapping ink plates. Depth order = multiply-blended plates overlap with deliberate misregistration offset. Echo, Balance: Not specified. |

## Formula & Procedural Algorithm
Misregistered spot-ink offset $(\Delta x, \Delta y)$ with multiply blend mode between ink plates $I_1, I_2$:
$$C_{\text{overprint}} = I_1(x, y) \times I_2(x + \Delta x, y + \Delta y)$$

```text
function render_overprint_zine(layer_a, layer_b, dx = 4, dy = -3):
  draw_paper_grain(opacity = 0.08)
  draw_layer(layer_a, x = 0, y = 0, blend = "multiply", ink = oklch(0.62, 0.25, 350))
  draw_layer(layer_b, x = dx, y = dy, blend = "multiply", ink = oklch(0.65, 0.22, 220))
```

## Grounded References & Standards
- **Stencil Overprint & Spot-Color Printmaking**, *Misregistration & Multiply Overprint*.
- **Independent Zine & Collage Traditions**, *Cut-Paper Hierarchy & Stencil Type*.
