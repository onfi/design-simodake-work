# Style Deep-Dive: Editorial & Magazine

`@references/02-rough-visual-competition/styles/editorial-magazine(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.45, Radius: 2px, Border: 0-1px rule, Shadow: 0, Chroma: 0.08, TypeRatio: 1.414, Media: 0.45, Motion: 0.20)`
- **Typography**: *Editorial Serif Contrast* ($r = 1.414$); drop caps, pull quotes, and strict $45 - 65\text{ ch}$ (CJK $30 - 40\text{ chars}$) measure.
- **Color**: Warm paper (`oklch(0.965 0.012 75)`), deep espresso/charcoal ink, and muted botanical/terracotta accents.

- Collapse multi-column editorial spreads cleanly to single-column rhythm on mobile without losing pull-quote hierarchy.
- **Print**: *Van de Graaf Canon* margins ($2:3:4:6$) and baseline grid lock across facing pages.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/editorial-serif-contrast`

- **Signature Colors (Main / Sub / Polarity)**: `main=#ee2536`, `sub=#1b1b1b`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho)`; in six measured pages and spreads, all six are ordered by horizontal and vertical directions only. Cuts are not drawn in any of the six: pictures and text columns are held apart by bands of paper (`gap`, three of six) or pictures run to the page edge and meet or cover each other (three of six). The headline spans the full width at the top in three of six; text columns appear in three and a drop cap in two. Pull quotes and facing-page margin proportions: Not specified. Columns and measure via `@references/03-detailed-style-definition/spacing-and-grid-systems/editorial-multi-column-flow`; full-bleed openings via `@references/04-page-and-asset-production/layouts/full-bleed-editorial-hero`; spreads via `@references/04-page-and-asset-production/layouts/typophoto-asymmetric-spread`. |
| **Fill** | Dominant face = `photo`: pictures are present in all six and cover more area than text in five; paper is the largest field in only two of six. Supporting faces = `type only` on paper (columns, captions, headline). Pictures bleed to the edge in three of six and sit inside paper margins in three. Chroma is low throughout (no field above $C = 0.08$): three works are achromatic, one is printed in a single sepia hue, and hue variety appears only inside one illustration. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=photo_clip, edge_mode=none, adjacency_mode=strict_distinct)` for pictures and `(fill_mode=void_canvas)` for text faces, toned by `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`. |
| **Face Relations** | *Adjacent*: Boundary = `gap` of paper between pictures and columns (three of six) or `overlap` (three of six: pictures over pictures, a text panel or title over a picture); `field edge` where a text band meets a full-bleed picture (one of six). Difference = `distinct` between picture and paper (boundary-weighted mean $\Delta L \approx 0.21\text{–}0.43$). Junction = `T-stop` where gaps meet in a picture grid (one work; not observable in the others). A caption sits directly below its picture in three of six. Alternation: Not specified. *Non-adjacent*: Dominance = one picture clearly larger than the rest in five of six. Balance = mass near the centre in all six, `symmetric` about the vertical axis in three. Depth order = text panel or title above the picture wherever they overlap (three of six). Echo: Not specified. |

## Formula & Procedural Algorithm
```text
function render_editorial_spread(W, H, ratio = 1.414):
  margins = { inner: 2*u, top: 3*u, outer: 4*u, bottom: 6*u }   // Van de Graaf 2:3:4:6
  draw_serif_display(x = margins.inner, y = margins.top, scale_r = ratio)
  draw_sans_body(measure_ch = 55, leading = 1.65)
```
- **Print Parity**: Lock baseline grids across facing verso/recto pages.

## Grounded References & Standards
- **Jan Tschichold**, *The Form of the Book* (Van de Graaf Canon margins).
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* & **W3C JLREQ** (CJK measure).
- **Measured sample of six magazine pages and double-page spreads (five from the 1920s–1930s, one contemporary) from an open image repository**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid*.
