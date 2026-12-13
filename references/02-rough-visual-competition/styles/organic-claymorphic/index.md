# Style Deep-Dive: Organic & Claymorphic

`@references/02-rough-visual-competition/styles/organic-claymorphic(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.38, Radius: 24px, Border: 0px, Shadow: 24px dual, Chroma: 0.12, TypeRatio: 1.250, Media: 0.40, Motion: 0.45)`
- **Surface**: Large rounded containers ($r \in [20, 32]\text{ px}$), three shadow layers: an inner top-left highlight, an inner bottom-right shade, and an outer bottom-right shadow ($\alpha \in [0.18, 0.50]$, grey or tinted with the surface hue). Containers differ in hue or tone from the ground they sit on.
- **Typography**: *Humanist Warm* with open apertures; body $\ge 16\text{ px}$.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/pastel-chalk-desaturated`, `@references/03-detailed-style-definition/typography/humanist-warm`, `@references/03-detailed-style-definition/surfaces-and-elevation/claymorphic-inflated-surface`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`, `@references/04-page-and-asset-production/layouts/expressive-spatial-layered`.
- Pair soft clay containers with high-contrast primary CTAs (APCA $|L^c| \ge 75$) so hierarchy never turns mushy.
- Use underdamped spring motion ($\zeta \in [0.70, 0.85]$) for tactile bounce.

- **Signature Colors (Main / Sub / Polarity)**: `main=#fdbcb4`, `sub=#add8e6`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `nest`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=nest, partition_mode=undivided)`; in five measured screens, all five place closed rounded frames on a ground, two let frames overlap one another, and three hold them apart with ground. Long straight edges are horizontal or vertical in four; one tilts its frames together as a pair. Cuts are not drawn: no frame carries an outline (border width zero in the three screens with readable styles); visibility = `color-field edge` softened by shadow, or `gap` between sibling frames. Corners are rounded in all five (computed radii about $16\text{–}32\text{ px}$). Ratios via `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`; overlapping arrangements via `@references/04-page-and-asset-production/layouts/expressive-spatial-layered`. |
| **Fill** | `solid field` frames on a `solid field` (three of five) or `gradient` (two of five) ground; every frame differs from its ground in hue or tone. No field dominates in four of five (largest field $0.32\text{–}0.49$ of the area). Large fields are pastel (lightness $0.89\text{–}0.96$, chroma $0.04\text{–}0.09$) in four of five and dark in one; saturated fields (chroma $0.14\text{–}0.20$) cover $2\text{–}19\%$. Rendered three-dimensional objects accompany the frames in two of five. `pattern` and `photo`: Not specified. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=none, adjacency_mode=strict_distinct)`, with shading from `@references/03-detailed-style-definition/surfaces-and-elevation/claymorphic-inflated-surface` and hues from `@references/03-detailed-style-definition/color-systems/pastel-chalk-desaturated`. |
| **Face Relations** | *Adjacent*: Boundary = `field edge` softened by an outer shadow (five of five), `overlap` (two of five), `gap` between siblings (three of five); `rule`: none observed. Difference = `distinct`, with a small to moderate lightness step (boundary-weighted mean $\Delta L \approx 0.13\text{–}0.31$). Junction, Alternation: Not specified. *Non-adjacent*: Dominance = Not specified (no field dominates by area in four of five). Balance = `asymmetric counterweight` left against right in three of five, `symmetric` in two; the mass centroid stays within $0.10$ of centre in all five. Echo = one frame fill recurs on frames that do not touch (three of five). Depth order = the smaller frame sits above the larger one (two of two overlapping cases). |

## Formula & Procedural Algorithm
```text
function render_clay_surface(x, y, w, h, base_oklch, radius = 24):
  draw_rect(x, y, w, h, fill = base_oklch, radius = radius)
  draw_inner_shadow(dx = 4, dy = 4, blur = 10, color = oklch(1.0, 0, 0, 0.45))   // Top-left highlight
  draw_inner_shadow(dx = -4, dy = -4, blur = 10, color = oklch(0.2, 0.03, h0, 0.25))  // Bottom-right shade
  draw_outer_shadow(dx = 8, dy = 12, blur = 24, color = oklch(0.2, 0.03, h0, 0.25))
  assert base_oklch != ground_oklch   // a clay surface never shares its ground's fill
```
- **Spring Interaction**: Use underdamped spring $\zeta \in [0.70, 0.85]$ on press/hover.

## Grounded References & Standards
- **Fluid Interface Spring Physics** (tactile spring physics).
- **W3C**, *WCAG 2.2 SC 1.4.11* non-text UI contrast ($\ge 3.0:1$).
- **Measured sample of five live screens (a utility demo, a generator, a reference page, a code snippet, an embedded dashboard demo) captured at one fixed viewport**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, computed border width, corner radius and shadow layers of the main containers, mass centroid*.
