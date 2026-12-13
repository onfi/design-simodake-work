# Style Deep-Dive: Neumorphism (Soft Extruded UI)

`@references/02-rough-visual-competition/styles/neumorphism-soft-ui(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.34, Radius: 18px, Border: 1px subtle, Shadow: 16px dual, Chroma: 0.04, TypeRatio: 1.200, Media: 0.25, Motion: 0.30)`
- Same-hue soft extruded and inset surfaces sculpted by dual opposing shadows (light top-left, soft dark bottom-right), paired with a mandatory `1px` contrast-guard border and crisp focus ring so interactive controls never fail WCAG 2.2. Ideal for audio/hardware controls, calm utilities, and tactile dashboards.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/monochromatic-achromatic`, `@references/03-detailed-style-definition/typography/neo-grotesque-system`, `@references/03-detailed-style-definition/surfaces-and-elevation/neumorphic-extruded-relief`, `@references/03-detailed-style-definition/surfaces-and-elevation/concentric-corner-radius-nesting`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#6c63ff`, `sub=#a3b1c6`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum label/icon luminance contrast floor |
| `radius_scale` | multiplier | $0.5$–$2.0$ | `1.0` | Multiplier applied to the `18px` soft corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `nest` on an undrawn `ortho` alignment: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=nest, partition_mode=undivided)`; in five measured in-genre screens, all five place closed raised frames inside one continuous ground, two nest frames inside frames (up to three deep), and every long straight edge is horizontal or vertical. Frames never share an edge: visibility = `gap` (bands of ground between frames). The frame outline itself is a light/dark shadow pair, joined by a faint one-pixel line in a tone near the ground in two of five and by no line in three. Corners are rounded in all five (computed radii from about $8\text{ px}$ to $50\text{ px}$, circles in two). A sixth screen sold under the same genre name used white cards with one-sided shadows over a photograph and is excluded. Ratios via `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`; radii of nested frames via `@references/03-detailed-style-definition/surfaces-and-elevation/concentric-corner-radius-nesting`. |
| **Fill** | Flat `solid field` in one tone: one ground carries $0.70\text{–}0.96$ of the area in all five, and every raised frame has the same fill as the ground it sits on. Ground lightness $L = 0.88\text{–}0.94$, chroma $\le 0.03$, achromatic share $0.93\text{–}0.99$; `photo`, `gradient` and `pattern` are absent. A saturated hue appears in one of five, at about $1\%$ of area (icons and thin rings); a `distinct` dark block appears once, nested inside a frame. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=hairline, adjacency_mode=shared_unified)`, with the shadow pair from `@references/03-detailed-style-definition/surfaces-and-elevation/neumorphic-extruded-relief` and tones from `@references/03-detailed-style-definition/color-systems/monochromatic-achromatic`. |
| **Face Relations** | *Adjacent*: Boundary = `gap`; a frame meets the ground through its shadow pair (dark side $0.10\text{–}0.15$ below the ground in lightness, light side at or near white), with a drawn `rule` added in two of five. Difference = `shared` in all five. Junction, Alternation: Not specified (frames do not meet). `overlap`: none observed. *Non-adjacent*: Dominance = the ground by area; no frame outranks another by tone. Balance = `symmetric` about the vertical axis in three of five, `asymmetric counterweight` (side by side) in two. Echo = identical raised units repeated along a row or grid in three of five. Depth order = a nested frame reads as raised above its parent (two of two nested cases); pressed or inset wells: Not specified. |

## Formula & Procedural Algorithm
Dual opposing shadow offsets $(\pm d, \pm d)$ with mandatory border/focus guard:
$$L_{\text{base}} \in [0.88, 0.94], \quad \Delta L_{\text{highlight}} = +0.06,\ \Delta L_{\text{shadow}} = -0.10$$

```text
function render_neumorphic_control(x, y, w, h, d = 8, is_inset = false):
  draw_dual_shadow(x, y, w, h, light = (-d, -d), dark = (+d, +d), inset = is_inset)
  draw_rect(x, y, w, h, fill = oklch(0.92, 0.01, 230), border = 1, radius = 18)
```

## Grounded References & Standards
- **Japanese & Digital UI Galleries**, *Neumorphism Soft UI*.
- **W3C**, *WCAG 2.2 SC 1.4.11* (Non-text Contrast $\ge 3:1$ boundary guard).
- **Measured sample of six live first screens (two shadow generators, a component-library demo, three kit pages; five in the genre) captured at one fixed viewport**, *colour fields by area, lightness and chroma of the ground, edge-direction spectrum, computed border width, corner radius and shadow offsets of the main containers, mass centroid*.
