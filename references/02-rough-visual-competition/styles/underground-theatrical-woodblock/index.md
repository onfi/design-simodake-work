# Style Deep-Dive: Underground Theatrical Woodblock

`@references/02-rough-visual-competition/styles/underground-theatrical-woodblock(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.10, Radius: 0px, Border: 3px solid, Shadow: 0px, Chroma: 0.24, TypeRatio: 1.618, Media: 0.60, Motion: 0.25)`
- Dense, high-impact avant-garde theatrical broadsheet style combining silkscreen ink bleed, saturated mineral pigments, vertical and diagonal display typography, and dramatic crowd-bill saturation.
- **Recommended Phase 3/4 Companions**: `@references/04-page-and-asset-production/layouts/theatrical-broadsheet-dense-bill`, `@references/03-detailed-style-definition/color-systems/underground-woodblock-mineral-ink`, `@references/03-detailed-style-definition/surfaces-and-elevation/silkscreen-rough-ink-bleed-surface`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum luminance contrast for dense theatrical bill copy |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (broadsheet posters favor `0px`) |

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
