# Style Deep-Dive: Illustration-Led

`@references/02-rough-visual-competition/styles/illustration-led(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.40, Radius: 12px, Border: 1px, Shadow: 8px, Chroma: 0.16, TypeRatio: 1.250, Media: 0.55, Motion: 0.40)`
- **System Consistency**: Lock global illustration invariants—stroke weight ($2\text{ px}$), corner roundness, perspective angle (flat $0^\circ$ vs. isometric $30^\circ$), and shared 6-role palette tokens.
- **Metaphor**: Prefer bespoke geometric diagrams, architectural line-art, or tactile textured vectors over generic flat characters.
- Pair spot illustrations cleanly with concise microcopy and empty/onboarding states; normalize SVG `viewBox` and use `currentColor` where theme-adaptive.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/semantic-token-architecture`, `@references/03-detailed-style-definition/typography/humanist-warm`, `@references/03-detailed-style-definition/surfaces-and-elevation/flat-hairline-border-system`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`

- **Signature Colors (Main / Sub / Polarity)**: `main=#eb5e40`, `sub=#1c8c82`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho` + `nest`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=dominant)` with `nest`ed spot-illustration frames (`12px` corners) and `curve`d geometric vector contours; Visibility = `gap` (generous whitespace) and `visible rule` (`1px` container borders, `2px` illustration keylines). Ratios via `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids` or the Phase 4 partition catalog. |
| **Fill** | Dominant face is a clean `solid field` ground; supporting frames carry vector `solid field` spot fills (offset `(4, 4)` beneath `2px` ink contours) and `type only` concise microcopy. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=hairline, adjacency_mode=tonal_step)` with palette roles via `@references/03-detailed-style-definition/color-systems/semantic-token-architecture`. `gradient`, `photo`, `pattern`: Not specified. |
| **Face Relations** | *Adjacent*: Boundary = `gap` (whitespace separating microcopy and spot illustrations) and `rule` (`1px` border and `2px` round-capped illustration keyline), with local `overlap` between contour strokes and offset spot fills. Difference = `step` or `distinct` between ground and shared 6-role palette spot fills. Alternation, Junction: Not specified. *Non-adjacent*: Dominance = clean ground by area; spot illustrations and `primary_container` fills carry focal weight. Echo = shared `2px` stroke weight, corner roundness, and 6-role palette across illustrations. Balance: Not specified. Depth order = `2px` ink contours sit above offset spot fills. |

## Formula & Procedural Algorithm
```text
function render_spot_illustration(viewBox = 240, stroke_w = 2.0, palette_tokens):
  set_stroke(width = stroke_w, cap = "round", join = "round", color = palette_tokens.ink)
  draw_primary_contours(snap_to_grid = 4)
  draw_spot_fills(color = palette_tokens.primary_container, offset = (4, 4))
```
- **Theme Parity**: Bind strokes to `currentColor` so light/dark mode switches automatically.

## Grounded References & Standards
- **W3C**, *SVG 2* (`viewBox`, `currentColor`, `aria-hidden` semantics).
- **Tonal Elevation Systems** icon & illustration keyline consistency.
