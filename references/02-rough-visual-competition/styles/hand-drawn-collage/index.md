# Style Deep-Dive: Hand-Drawn & Scrapbook / Collage

`@references/02-rough-visual-competition/styles/hand-drawn-collage(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.25, Radius: 2px, Border: 1.5px organic, Shadow: 6px paper, Chroma: 0.18, TypeRatio: 1.333, Media: 0.65, Motion: 0.35)`
- **Geometry**: Intentional rotations on decorative layers ($|\theta| \le 24^\circ$ for photo cutouts, $|\theta| \le 6^\circ$ for stickers and cards) while keeping body copy horizontal ($\theta = 0^\circ$) for readability.
- **Texture**: Cutout silhouettes, paper-grain overlays, tape corners, and hand-drawn SVG/vector strokes.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`, `@references/03-detailed-style-definition/typography/humanist-warm`, `@references/03-detailed-style-definition/typography/hand-scratched-jitter-title-type`, `@references/03-detailed-style-definition/surfaces-and-elevation/paper-grain-and-tactile-noise`.
- Keep all interactive controls (buttons, nav, forms) on clean, predictable hitboxes ($\ge 44\text{ dp}$) even when decorative layers overlap.

- **Signature Colors (Main / Sub / Polarity)**: `main=#d95f43`, `sub=#e5b53a`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `nest`, free placement: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=nest, partition_mode=undivided)`; in six measured screens, four scatter closed pieces (photo cutouts, cards, drawn objects) over one ground with no band or column structure, and two keep an axis-aligned card grid. Pieces are tilted in three of six: photo cutouts by $8^\circ\text{–}24^\circ$ either way and small stickers by $3^\circ\text{–}6^\circ$ on the one screen with readable angles, a single card by about $1^\circ\text{–}2^\circ$ on another; text blocks, headlines and controls are horizontal in all six. Hand-drawn `curve` lines link or divide pieces in two of six. Visibility = `color-field edge` of each piece, or `visible rule` as a thin drawn outline (two of six). Placement via `@references/04-page-and-asset-production/layouts/dada-anti-grid-cutout-layout` and `@references/03-detailed-style-definition/spacing-and-grid-systems/broken-deconstructed-overlap-grid`. |
| **Fill** | A plain `solid field` ground, light in five of six (lightness $0.96\text{–}1.00$, share $0.55\text{–}0.84$) and black in one; pieces are `photo` cutouts (three of six) and hand-drawn line work or brush marks (four of six). Saturated colour comes in small pieces only (chroma $0.11\text{–}0.26$, at most $5\%$ of the area each). A paper-warm ground tint appears in two of six. Tape corners and paper grain: Not specified (seen in none of the six). `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=photo_clip, adjacency_mode=strict_distinct)`, with piece edges from `@references/03-detailed-style-definition/surfaces-and-elevation/cutout-sticker-die-cut-edge` and ground/ink pairing from `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (three of six) or `gap`, pieces lying apart on the ground (three of six); `rule` as an outline in two. Difference = `distinct` (boundary-weighted mean $\Delta L \approx 0.27\text{–}0.32$ in four of six). Junction, Alternation: Not specified. *Non-adjacent*: Dominance = the ground by area. Balance = mass centred (centroid within $0.11$ of centre in all six): a centred horizontal text column flanked by scattered pieces in two, an all-over scatter in two, a grid in two. Echo = one piece treatment (bordered photo, outlined card) recurs on pieces that do not touch (three of six). Depth order = text and controls are never covered by a piece (six of six); order among pieces: Not specified. |

## Formula & Procedural Algorithm
```text
function render_collage_layer(items, body_blocks):
  for item in items:
    limit = 24 if item.kind == "photo_cutout" else 6
    theta = clamp(-limit, random_angle(), +limit)
    draw_rotated_cutout(item, angle_deg = theta, shadow = (2, 4, 6, oklch(0.2, 0, 0, 0.15)))
  for block in body_blocks:
    draw_horizontal(block, angle_deg = 0, hitbox_min = 44)
```
- **Legibility Guard**: Interactive buttons and body text remain strictly horizontal ($\theta = 0^\circ$).

## Grounded References & Standards
- **W3C**, *WCAG 2.2 SC 2.5.8* target size invariants.
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (horizontal body legibility).
- **Measured sample of six live screens (four sites built from scattered cutouts, cards or hand-drawn lines, and two embedded dashboard demos) captured at one fixed viewport**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, computed rotation angles, borders and shadows of visible boxes, mass centroid*.
