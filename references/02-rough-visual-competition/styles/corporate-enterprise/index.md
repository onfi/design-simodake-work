# Style Deep-Dive: Corporate & Enterprise

`@references/02-rough-visual-competition/styles/corporate-enterprise(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.35, Radius: 8px, Border: 1px, Shadow: 8px, Chroma: 0.12, TypeRatio: 1.200, Media: 0.25, Motion: 0.20)`
- **Color**: Cool slate/navy neutrals + trustworthy blue/indigo primary (`oklch(0.50 0.16 250)`) + strict 4-role semantic feedback colors. The primary hue either stays on buttons, links and small marks over a white ground or fills one full-width hero band; other hues stay marginal.
- **Geometry**: Clean 2-tier elevation, explicit `1px` input/card boundaries, tabular numerals in all data/pricing matrices.

- Differentiate through razor-sharp microtypography, real interactive product tables, and consistent `24×24` optical iconography rather than generic stock imagery.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/neo-grotesque-system`

- **Signature Colors (Main / Sub / Polarity)**: `main=#635bff`, `sub=#00d4ff`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho)`. In seven measured first screens all are stacks of full-width horizontal bands under a navigation strip, and long edges are horizontal or vertical in all seven. Inside the hero band, four of seven set a text block left against media or a rail on the right and three of seven centre everything. Visibility is `color-field edge` between bands (five of seven); on white pages bands share the ground and are parted by a hairline `visible rule` or left `invisible` (two of seven). Thick rules never occur. Band heights and splits via `@references/04-page-and-asset-production/layouts/centered-product-showcase-hero` and `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`; spacing via `@references/03-detailed-style-definition/spacing-and-grid-systems/four-eight-point-spatial-scale`. |
| **Fill** | Flat `solid field`: flat share $0.93\text{–}0.98$ in five of seven. The largest field is white (two of seven), a blue-to-violet field (three of seven), a pale blue panel (one) or a `photo` (one); `gradient` occurs inside hero bands in two. In four of seven every chromatic field of at least $1\%$ of the area lies in one blue-violet hue band; on white pages that hue covers only $2\text{–}3\%$ (buttons, links, marks). Cards, inputs and panels carry a one-pixel light border in five of seven. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=hairline, adjacency_mode=strict_distinct)`, `@references/03-detailed-style-definition/color-systems/monochrome-plus-single-signal`. |
| **Face Relations** | *Adjacent*: Boundary = `field edge` between bands (five of seven) or `rule` as a hairline around cards and rails (three of seven); `overlap` in three of seven, where a product-interface panel or input is laid over the hero band or photograph. Difference = `distinct` (boundary-weighted mean $\Delta L \approx 0.2\text{–}0.4$). Junction = `T-stop` (one of seven; not observable elsewhere). Alternation: light and saturated bands alternate down the page in one of seven; otherwise Not specified. *Non-adjacent*: Dominance = one hero band by area (seven of seven); on white pages the filled primary button is the sole carrier of the accent. Echo = the primary hue recurs on buttons and links that do not touch (four of seven). Balance = `symmetric` (three of seven) or `asymmetric counterweight` with text left and media right (four of seven). Depth order = the white interface panel sits above the coloured band or photograph (three of three overlaps). |

## Formula & Procedural Algorithm
```text
function render_enterprise_panel(x, y, w, h, elevation_tier = 1):
  shadow = (0, 2 * elevation_tier, 4 * elevation_tier, oklch(0.15, 0.02, 250, 0.06))
  draw_rect(x, y, w, h, fill = oklch(1.0, 0, 0), border = 1, border_color = oklch(0.88, 0.01, 250), radius = 8, shadow = shadow)
  enforce_tabular_numerals(all_numeric_cells)
```
- **Target Size**: All interactive controls inside enterprise panels satisfy $W \times H \ge 44 \times 44\text{ dp}$.

## Grounded References & Standards
- **Dual-Tier Enterprise Spacing Systems**, enterprise spacing & token hierarchy.
- **W3C**, *WCAG 2.2 AA* compliance baseline.
- **Measured sample of seven first-screen captures of enterprise vendor and design-system sites (accessed 2026)**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid, container border, radius and shadow*.
