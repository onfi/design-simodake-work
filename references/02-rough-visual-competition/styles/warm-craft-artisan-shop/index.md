# Style Deep-Dive: Warm Craft & Artisan Shop

`@references/02-rough-visual-competition/styles/warm-craft-artisan-shop(contrast_floor=78, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.44, Radius: 0px, Border: 1px, Shadow: 0, Chroma: 0.09, TypeRatio: 1.250, Media: 0.60, Motion: 0.20)`
- **Color & Polarity**: White, neutral pale grey, or unbleached parchment ground (`oklch(0.96 0.018 80)`); warmth is carried mainly by photographed material (wood, clay, wool) rather than by the ground. Espresso/charcoal ink (`oklch(0.22 0.02 55)`), and terracotta/ochre/sage accents (`chroma = 0.08–0.12`). Body APCA $|L^c| \ge 78$.
- **Typography**: Warm *Humanist Serif* or *Old-Style Serif* for editorial titles ($r = 1.250$) paired with clean *Humanist Sans* for pricing, specs, and provenance notes.
- **Spatial Rhythm**: Generous editorial margins; the opening screen stacks a thin navigation band over one full-width media band, followed by asymmetrical 2-column showcase grids, and subtle `1px` warm-taupe dividers (`alpha = 0.18`).
- **Companion Techniques**: `@references/03-detailed-style-definition/spacing-and-grid-systems/asymmetric-golden-silver-grid`, `@references/03-detailed-style-definition/surfaces-and-elevation/paper-grain-and-tactile-noise`, `@references/03-detailed-style-definition/surfaces-and-elevation/flat-hairline-border-system`, `@references/03-detailed-style-definition/color-systems/earth-mineral-organic`, `@references/03-detailed-style-definition/typography/editorial-serif-contrast`, `@references/04-page-and-asset-production/layouts/full-bleed-editorial-hero`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#a0522d`, `sub=#637545`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | `65–95` | `78` | Minimum body/caption luminance contrast floor |
| `radius_scale` | multiplier | `0.5–1.5` | `1.0` | Multiplier applied to soft organic corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`, stacked bands: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho)`; in seven measured opening screens, all seven are axis-aligned and six stack a thin navigation band over one full-width media band; one sets three columns on an inset sheet. Visibility = `color-field edge` (the photograph against the ground) in all seven, with a `visible rule` as a hairline in two; drawn borders sit on under $5\%$ of boxes in the five screens with readable styles. Corners are square: zero radius on $98\text{–}100\%$ of boxes in four of those five. Showcase grids below the opening screen: Not specified. Ratios via `@references/04-page-and-asset-production/layouts/full-bleed-editorial-hero`. |
| **Fill** | `photo` for the dominant face in five of seven, a framed `photo` as one column in one, and a one-colour hand-drawn `pattern` in one; supporting faces are `solid field` and `type only`. Page grounds are white or neutral pale grey in six of seven (lightness $0.89\text{–}1.00$); warm hue (chroma $0.03\text{–}0.12$) enters through photographed material such as wood and wool in two, and a single saturated red through line drawing in one. Dark bands serve as navigation or frame in three. `gradient`: Not specified. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=photo_clip, edge_mode=none, adjacency_mode=strict_distinct)`; palette via `@references/03-detailed-style-definition/color-systems/earth-mineral-organic`. |
| **Face Relations** | *Adjacent*: Boundary = `field edge` (seven of seven); `overlap` where a caption plate or caption type is set over the photograph (three of seven); `rule` in two. Difference = `distinct` (photograph against flat ground; boundary-weighted mean $\Delta L \approx 0.17\text{–}0.31$ in five of seven). Junction, Alternation: Not specified. *Non-adjacent*: Dominance = the media band by area (at least half the screen in six of seven). Balance = `symmetric` in four of seven, weight to one side in three. Echo: Not specified. Depth order = caption above photograph (three of three overlapping cases). |

## Formula & Procedural Algorithm
- **Warmth & Grain Balance**: Subtle paper noise opacity $\alpha_{\text{grain}} \in [0.02, 0.04]$; image aspect ratios locked to $4:5$ or $3:4$ for tactile product framing.
```text
function render_artisan_showcase(items, canvas_W, pad = 48):
  draw_nav_band(height = "thin"); draw_full_width_media_band(hero.photo, caption = "over photo or on a plate")
  apply_subtle_grain(alpha = 0.03, blend = "multiply")
  cols = 2 if canvas_W >= 768 else 1
  for idx, item in enumerate(items):
    draw_framed_media(item.photo, aspect = "4:5", radius = 0)
    draw_serif_title(item.title, ratio = 1.250)
    draw_provenance_meta(item.origin, item.price, tabular = true)
```

## Grounded References & Standards
- **William Morris (1893)**, *The Ideal Book* (material honesty, proportion, and legible craft typography).
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design* (proportional image-to-text cadence).
- **Measured sample of seven live shop opening screens (pottery, household goods, hand-made objects) captured at one fixed viewport**, *colour fields by area, hue and lightness distribution, flat-area share, edge-direction spectrum, lightness difference across field boundaries, computed radius, border and shadow counts of visible boxes, mass centroid*.
