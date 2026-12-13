# Style Deep-Dive: Swiss (International Typographic Style)

`@references/02-rough-visual-competition/styles/swiss-international(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.45, Radius: 0px, Border: 0px, Shadow: 0, Chroma: 0.22, TypeRatio: 1.333, Media: 0.20, Motion: 0.10)`
- **Geometry**: Strict $12$-column grid of two perpendicular directions used as an undrawn guide: fields meet as colour-field edges or are held apart by bands of ground, never by hairline rules; sharp `0px` corners everywhere. Asymmetric column splits (`8:4`, `61.8:38.2`). The whole grid may rotate as one block; angles are never mixed.
- **Color**: Two or three flat fields carry over $90\%$ of the area: a stark ground (pure white `#ffffff` / `oklch(1.00 0.00 0)`, deep solid black `#0e0e0e` / `oklch(0.16 0.00 0)`, or the single chromatic hue itself, e.g. vermilion `#d92b2b` / `oklch(0.58 0.22 28)`) plus one or two high-contrast fields. At most one chromatic hue per sheet; any further colour stays under $1\%$ of the area.
- **Typography**: *Swiss Objective*—tight-tracked bold grotesque (`-0.03em`, leading `1.08–1.15`) paired with tabular monospace indices (`01 / ...`).

- **Alignment**: Strict flush-left, rag-right; align every text baseline and field edge to the underlying grid.
- **Print**: ISO 216 A-series ($1:\sqrt{2}$) with $3\text{ mm}$ bleed and flush-left colophons.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/monochrome-plus-single-signal`, `@references/03-detailed-style-definition/typography/swiss-objective`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#d92b2b`, `sub=#ffffff`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`, optionally rotated as a whole: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho)`; the plane is ordered by one system of two perpendicular directions and never by mixed angles. In six measured works, three keep the system axis-aligned, two rotate the entire system as one block (by $45^\circ$ and by about $15^\circ$, `cut_family=diag` with a single angle), and one replaces it with concentric arcs. Cuts are not drawn: no measured work divides fields with hairline rules; visibility is `color-field edge` or `gap`. Text stays flush left. Column counts and split ratios via `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids` and `@references/03-detailed-style-definition/spacing-and-grid-systems/twelve-column-swiss-modular`. |
| **Fill** | Flat `solid field` and `type only`: in all six measured works the two or three largest fields cover over $90\%$ of the area and the largest alone covers roughly half to four fifths. At most one chromatic hue per sheet beside black, white, and grey; other colours appear only as accents under $1\%$ of the area (`@references/03-detailed-style-definition/color-systems/monochrome-plus-single-signal`). `photo` is described in written sources but absent from the measured sample. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=none, adjacency_mode=strict_distinct)`. |
| **Face Relations** | *Adjacent*: Boundary = `field edge` (five of six works) or `gap`, where bands of ground separate fields (one of six). Difference = `distinct` with a large lightness step (boundary-weighted mean $\Delta L \approx 0.3\text{–}0.4$ in all six). Junction = `T-stop` where gaps meet (one work; not observable in the others). `overlap` occurs once, between two words of different tone. Alternation: Not specified. *Non-adjacent*: Dominance = one ground field by area. Balance = `asymmetric counterweight`; the mass centroid sits off-centre in four of six, usually low. Echo = small identical accent units repeated across the field (one of six). Depth order: Not specified. |

## Formula & Procedural Algorithm
```text
function render_swiss_grid(canvas_W, cols = 12, pad = 32, ratio_split = [8, 4], system_angle = 0):
  // system_angle rotates the whole perpendicular system as one block; 0 keeps it axis-aligned
  col_W = (canvas_W - 2 * pad) / cols
  x_split = pad + ratio_split[0] * col_W            // an alignment edge, not a drawn line
  fill_field(x0 = 0, x1 = x_split, color = ground)  // ground is the largest field
  fill_field(x0 = x_split, x1 = canvas_W, color = contrast_field)   // meets the ground as a colour-field edge
  assert abs(L(ground) - L(contrast_field)) >= 0.30
  draw_display_text(x = pad, w = ratio_split[0] * col_W - 24, tracking = -0.03, leading = 1.10)
  draw_mono_index(x = x_split + 24, tracking = +0.08, accent = oklch(0.58, 0.23, 28))
  assert count_chromatic_hues() <= 1
```
- **Field Invariant**: with fields sorted by area, $\mu(F_1) + \mu(F_2) + \mu(F_3) \ge 0.90$, and touching fields differ by $|\Delta L| \ge 0.30$.
- **Corner Invariant**: $r = 0\text{ px}$ globally; zero drop shadows; no rules between fields.

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design* (International Typographic Style).
- **ISO 216**, A-series proportional geometry.
- **Encyclopedia entries and an open design textbook chapter on mid-century Swiss grid typography**, *modular grid as the basis, flush-left ragged-right setting, photography over illustration, asymmetric balance through open ground*.
- **Josef Müller-Brockmann (1981)**, *Grid and Design Philosophy* (essay; grid of crossing verticals and horizontals as an ordering guide, alignment and repetition across fields).
- **Measured sample of six poster reproductions (1951–1960) from an open image repository**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid*.
