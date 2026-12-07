# Style Deep-Dive: Warm Craft & Artisan Shop

`@references/02-rough-visual-competition/styles/warm-craft-artisan-shop(contrast_floor=78, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.44, Radius: 6px, Border: 1px, Shadow: 0.10, Chroma: 0.09, TypeRatio: 1.250, Media: 0.60, Motion: 0.20)`
- **Color & Polarity**: Unbleached linen/parchment ground (`oklch(0.96 0.018 80)`), espresso/charcoal ink (`oklch(0.22 0.02 55)`), and terracotta/ochre/sage accents (`chroma = 0.08–0.12`). Body APCA $|L^c| \ge 78$.
- **Typography**: Warm *Humanist Serif* or *Old-Style Serif* for editorial titles ($r = 1.250$) paired with clean *Humanist Sans* for pricing, specs, and provenance notes.
- **Spatial Rhythm**: Generous editorial margins, asymmetrical 2-column showcase grids, and subtle `1px` warm-taupe dividers (`alpha = 0.18`).
- **Companion Techniques**: `@references/03-detailed-style-definition/spacing-and-grid-systems/asymmetric-golden-silver-grid`, `@references/03-detailed-style-definition/surfaces-and-elevation/paper-grain-and-tactile-noise`, `@references/03-detailed-style-definition/surfaces-and-elevation/flat-hairline-border-system`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | `65–95` | `78` | Minimum body/caption luminance contrast floor |
| `radius_scale` | multiplier | `0.5–1.5` | `1.0` | Multiplier applied to soft organic corner radius |

## Formula & Procedural Algorithm
- **Warmth & Grain Balance**: Subtle paper noise opacity $\alpha_{\text{grain}} \in [0.02, 0.04]$; image aspect ratios locked to $4:5$ or $3:4$ for tactile product framing.
```text
function render_artisan_showcase(items, canvas_W, pad = 48):
  apply_subtle_grain(alpha = 0.03, blend = "multiply")
  cols = 2 if canvas_W >= 768 else 1
  for idx, item in enumerate(items):
    draw_framed_media(item.photo, aspect = "4:5", radius = 6)
    draw_serif_title(item.title, ratio = 1.250)
    draw_provenance_meta(item.origin, item.price, tabular = true)
```

## Grounded References & Standards
- **William Morris (1893)**, *The Ideal Book* (material honesty, proportion, and legible craft typography).
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design* (proportional image-to-text cadence).
