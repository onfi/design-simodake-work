# Style Deep-Dive: Editorial & Magazine

`@references/02-rough-visual-competition/styles/editorial-magazine(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.45, Radius: 2px, Border: 0-1px rule, Shadow: 0, Chroma: 0.08, TypeRatio: 1.414, Media: 0.45, Motion: 0.20)`
- **Typography**: *Editorial Serif Contrast* ($r = 1.414$); drop caps, pull quotes, and strict $45 - 65\text{ ch}$ (CJK $30 - 40\text{ chars}$) measure.
- **Color**: Warm paper (`oklch(0.965 0.012 75)`), deep espresso/charcoal ink, and muted botanical/terracotta accents.

- Collapse multi-column editorial spreads cleanly to single-column rhythm on mobile without losing pull-quote hierarchy.
- **Print**: *Van de Graaf Canon* margins ($2:3:4:6$) and baseline grid lock across facing pages.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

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
