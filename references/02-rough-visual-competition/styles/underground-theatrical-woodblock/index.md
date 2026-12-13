# Style Deep-Dive: Underground Theatrical Woodblock

`@references/02-rough-visual-competition/styles/underground-theatrical-woodblock(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.10, Radius: 0px, Border: 3px solid, Shadow: 0px, Chroma: 0.24, TypeRatio: 1.618, Media: 0.60, Motion: 0.25)`
- Dense, high-impact avant-garde theatrical broadsheet style combining silkscreen ink bleed, saturated mineral pigments, vertical and diagonal display typography, and dramatic crowd-bill saturation.
- **Recommended Phase 3/4 Companions**: `@references/04-page-and-asset-production/layouts/theatrical-broadsheet-dense-bill`, `@references/03-detailed-style-definition/color-systems/underground-woodblock-mineral-ink`, `@references/03-detailed-style-definition/surfaces-and-elevation/silkscreen-rough-ink-bleed-surface`, `@references/03-detailed-style-definition/typography/japanese-vertical-tategaki`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#b81d24`, `sub=#e8c824`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum luminance contrast for dense theatrical bill copy |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (broadsheet posters favor `0px`) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho` + `nest`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=dominant)`; dense broadsheet poster (`0px` radius) divided into a woodblock illustration zone and venue block framed by heavy `3px` solid `visible rule`s, overlaid with vertical and diagonal display type. Layout proportions via `@references/04-page-and-asset-production/layouts/theatrical-broadsheet-dense-bill`. |
| **Fill** | Dominant face = `solid field` (deep mineral pigment ground) and `photo` / woodblock illustration with silkscreen rough ink bleed; supporting faces = dense `type only` (`vertical-rl` and diagonal display headlines) and `3px` bordered venue blocks. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=hairline, adjacency_mode=strict_distinct)`, `@references/03-detailed-style-definition/color-systems/underground-woodblock-mineral-ink`, `@references/03-detailed-style-definition/surfaces-and-elevation/silkscreen-rough-ink-bleed-surface`. |
| **Face Relations** | *Adjacent*: Boundary = `rule` (`3px` solid venue block border) and `overlap` (dense vertical/diagonal display type and silkscreen ink bleed over the woodblock illustration and mineral ground). Difference = `distinct` (high-contrast mineral pigment ink against dark mineral ground). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = high-density ink-covered illustration and mineral ground ($\rho_{\text{ink}} \ge 0.78$). Depth order = dense display typography and stamped venue blocks sit above the woodblock illustration and mineral ground. Echo, Balance: Not specified. |

## Formula & Procedural Algorithm
Broadsheet ink-coverage density $\rho_{\text{ink}}$ with silkscreen edge-bleed kernel radius $\sigma_{\text{bleed}}$:
$$I_{\text{bleed}}(x, y) = \big(G_{\sigma_{\text{bleed}}} * I_{\text{plate}}\big)(x, y) \cdot \big(1 + \alpha_{\text{fiber}} N(x, y)\big), \quad \rho_{\text{ink}} \ge 0.78$$

```text
function compose_theatrical_broadsheet(poster_w, poster_h, title, venue_meta):
  fill_mineral_ground(ink = oklch(0.24, 0.08, 25))
  draw_woodblock_illustration(bounds = (0, 0, poster_w, poster_h * 0.72), bleed = 1.5)
  place_dense_headline(title, orientation = "vertical-rl", scale = 1.618, weight = 900)
  stamp_venue_block(venue_meta, border = "3px solid", ink = oklch(0.92, 0.14, 95))
```

## Grounded References & Standards
- **Avant-Garde Theatrical Broadsheet Design**, *High-Density Surface Coverage & Overprint Drama*.
- **Silkscreen & Mineral Pigment Printmaking**, *Substrate Ink Bleed & Spot-Color Layering*.
