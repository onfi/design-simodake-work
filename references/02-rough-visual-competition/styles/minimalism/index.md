# Style Deep-Dive: Minimalism

`@references/02-rough-visual-competition/styles/minimalism(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.55, Radius: 4px, Border: 0-1px, Shadow: 0, Chroma: 0.04, TypeRatio: 1.250, Media: 0.25, Motion: 0.15)`
- **Color & Polarity**: Achromatic or near-achromatic ground (`oklch(0.99 0.002 h0)` or `oklch(0.13 0.002 h0)`) + single restrained accent (well under $5\%$ of the area). Body APCA $|L^c| \ge 85$.
- **Typography**: Clean *Neo-Grotesque* or *Humanist Sans*; hierarchy driven strictly by scale ($r = 1.250$) and weight (`700` vs `400`), never decorative badges.
- **Spatial Rhythm**: Macro section cadence $p_{\text{section}} \in [64, 128]\text{ px}$; cards rely on Gestalt proximity ($d_{\text{intra}} \le 0.5\,d_{\text{inter}}$) and hairline `1px` dividers rather than heavy boxes.

- **Salience**: Enforce $W(L_1) \ge 1.5\,W(L_2) \ge 2.25\,W(L_3)$ through scale and whitespace isolation.
- **Print**: Uncoated matte paper stock, generous outer margins ($\ge 20\text{ mm}$), pure black $(0,0,0,100)$ text.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/monochrome-plus-single-signal`, `@references/03-detailed-style-definition/typography/neo-grotesque-system`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes`, `@references/04-page-and-asset-production/layouts/centered-product-showcase-hero`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#4b3a2f`, `sub=#a89f94`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=undivided)`; in six measured first screens, all six order the plane by horizontal and vertical directions only. Cuts are mostly not drawn: visibility is `invisible` (content placed by alignment alone, three of six) or `color-field edge` between full-width bands (three of six); three of six add a single full-width horizontal hairline (`visible rule`) that closes the navigation, a section or the footer, and none draws a box around content. A tile grid held apart by `gap` appears in one of six. Measured containers carry no border in four of six and square corners in four of six. Section spacing and measure via `@references/03-detailed-style-definition/spacing-and-grid-systems/luxury-generous-whitespace`; a centred single-axis first screen via `@references/04-page-and-asset-production/layouts/centered-product-showcase-hero`. |
| **Fill** | Dominant face = `void` ground carrying `type only`: one light, near-achromatic ground is the largest field in all six (share $0.55\text{–}0.97$, at least $0.81$ in four), and near-grey pixels make up at least $0.88$ of the area in five of six. A dark ground as the largest field appears in none of the six. Supporting faces = `photo` (five of six), set on the ground as a single object, and flat `solid field` bands. Chromatic colour enters only through the photograph and one small action accent, each accent well under $2\%$ of the area. Box shadows are absent in five of six. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=none, adjacency_mode=shared_unified)`, toned by `@references/03-detailed-style-definition/color-systems/monochrome-plus-single-signal`. |
| **Face Relations** | *Adjacent*: Boundary = `field edge` or no visible boundary; `rule` as a single hairline in three of six; `gap` in one of six. Difference = `shared` (faces sit on one ground and are told apart by spacing or a hairline); where a band or a photograph meets the ground the step is `distinct` (boundary-weighted mean $\Delta L \approx 0.26\text{–}0.34$ in all six, mostly text and image against ground). Junction = `through` where gaps cross (one work; not observable in the others). `overlap` in none of the six. Alternation: Not specified. *Non-adjacent*: Dominance = the ground by area, with one focal object or text block per screen in five of six. Balance = `symmetric` about the vertical axis in four of six, `asymmetric counterweight` with flush-left text in two. Echo = the accent appears once or twice and is not repeated across faces. Depth order: Not specified. |

## Formula & Procedural Algorithm
```text
function render_minimal_section(canvas_W, items, pad_section = 96, gap = 24):
  content_W = min(1040, canvas_W - 64)
  x0 = (canvas_W - content_W) / 2
  y = pad_section
  for item in items:
    assert item.salience_ratio >= 1.5 or item.is_leaf
    draw_flat_surface(x0, y, content_W, item.h, bg = oklch(0.99, 0.002, h0), border = 0)
    y += item.h + gap
```
- **Line-Length Cap**: $\le 65\text{ ch}$ (Latin) / $\le 40\text{ chars}$ (CJK) centered inside `Center` primitive.

## Grounded References & Standards
- **Dieter Rams**, *Ten Principles for Good Design* ("Less, but better").
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (proportional scale & measure).
- **Measured sample of six first screens of live sites commonly cited for the genre (captured at a fixed desktop viewport)**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid, computed border widths, corner radii and shadows of containers*.
