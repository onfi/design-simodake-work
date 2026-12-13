# Style Deep-Dive: Industrial Hardware Tactile

`@references/02-rough-visual-competition/styles/industrial-hardware-tactile(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.30, Radius: 6px, Border: 1.5px bevel, Shadow: 0px, Chroma: 0.16, TypeRatio: 1.250, Media: 0.30, Motion: 0.30)`
- Physical hardware-inspired interface language featuring anodized aluminum or matte polycarbonate surfaces, recessed LCD/OLED readouts, knurled rotary controls, tactile mechanical switches, and safety-orange or amber status indicators.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/surfaces-and-elevation/neumorphic-extruded-relief`, `@references/03-detailed-style-definition/typography/technical-developer-mono`, `@references/04-page-and-asset-production/motion-and-interaction/spring-physics-micro-interaction`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#f26200`, `sub=#00d5f4`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $65$–$105$ | `75` | Minimum luminance contrast for engraved labels and LED readouts |
| `radius_scale` | multiplier | $0.5$–$1.5$ | `1.0` | Corner radius multiplier (machined chassis favors `6px`) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `strip` on `ortho`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=strip)`; in six measured screens, every long straight edge is horizontal or vertical, and five cut the panel into horizontal bands that are each divided into a row of control strips or modules. Four set the panel as a closed frame inside a page ground (`nest`); two let it fill the screen. Visibility = `visible rule` (thin module outlines or dividers, three of six) or `color-field edge` with a tonal step (three of six). Rectangles are square-cornered and controls round: in the two screens with readable styles, $69\%$ and $84\%$ of boxes have zero radius. Ratios via `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids` and `@references/03-detailed-style-definition/spacing-and-grid-systems/high-density-dashboard-grid`. |
| **Fill** | Flat `solid field`, near-achromatic (achromatic share $0.88\text{–}0.99$ in all six); the largest field is dark (lightness $0.13\text{–}0.32$) in four and mid-grey in two. Saturated colour (chroma $0.11\text{–}0.19$) is confined to indicators, readouts, key caps and a casing strip, each a few percent of the area. `gradient` shading of panel faces appears in one of six and box shadows on almost no element in the two screens with readable styles; `photo` appears once. `pattern`: Not specified. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=hairline, adjacency_mode=tonal_step)`, with `@references/03-detailed-style-definition/color-systems/monochrome-plus-single-signal`. |
| **Face Relations** | *Adjacent*: Boundary = `rule` (three of six) or `field edge` (three of six); `gap` and `overlap`: none observed. Difference = `shared` where rules separate modules of one panel tone (three), `step` where bands differ slightly in lightness (three); labels, keys and readouts are `distinct` against the panel (boundary-weighted mean $\Delta L \approx 0.20\text{–}0.35$). Junction = `T-stop`, module dividers ending on the band rule or panel edge (two works; not observable in the others). Alternation: Not specified. *Non-adjacent*: Dominance = the panel tone by area; saturated colour is carried only by indicators and readouts. Echo = one control unit repeats along every row (six of six), and the accent hue recurs on controls that do not touch (three of six). Balance = even repetition across the panel, neither `symmetric` nor `radial`. Depth order: Not specified. |

## Formula & Procedural Algorithm
Physical key-travel depression $\Delta y$ and dual-bevel highlight/shadow balance:
$$y_{\text{pressed}} = y_0 + 2\text{ px}, \quad \text{Bevel}_{\text{top}} = +12\%\ L, \quad \text{Bevel}_{\text{bottom}} = -18\%\ L$$

```text
function render_tactile_switch(w, h, is_pressed, radius_scale = 1.0):
  r = 6 * radius_scale
  offset_y = 2 if is_pressed else 0
  draw_recessed_well(w, h, radius = r, fill = oklch(0.22, 0.01, 250))
  draw_keycap(w - 4, h - 4, y = offset_y, radius = r - 1,
              top_bevel = oklch(0.45, 0.01, 250), bottom_bevel = oklch(0.18, 0.01, 250))
```

## Grounded References & Standards
- **IEC / ISO Hardware Control Ergonomics**, *Tactile Feedback, Detents & Status Indicators*.
- **Dieter Rams / Industrial Design Principles**, *Honest Materials & Functional Clarity*.
- **Measured sample of six live screens (five browser instruments reproducing hardware front panels and one embedded dashboard demo) captured at one fixed viewport**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, computed radius, border and shadow counts of visible boxes, mass centroid*.
