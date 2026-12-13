# Style Deep-Dive: Bento Modular

`@references/02-rough-visual-competition/styles/bento-modular(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.25, Radius: 20px, Border: 1px, Shadow: 10px, Chroma: 0.12, TypeRatio: 1.200, Media: 0.45, Motion: 0.35)`
- **Geometry**: $C = 4\text{ or }6$ columns, uniform gutter $g \in [12, 24]\text{ px}$ left as a band of ground (cells never touch and no rule is drawn between them); cells span $(w_i \times h_i) \in \{1\times1, 2\times1, 1\times2, 2\times2\}$. Concentric inner radius $r_{\text{in}} = \max(0, r_{\text{out}} - p)$.
- **Surface**: `surface-container` cards that share the ground tone or sit one lightness step from it, told apart by a `1px` subtle outline rather than by a strong fill; a soft shadow is optional. Cards alternate high-density UI/metric tiles with sparse typographic statements; a saturated fill is reserved for the hero cell.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/neo-grotesque-system`.

- Anchor the grid with 1–2 `2x2` hero cells; keep `1x1` cells $\le 3$ data points each to prevent uniform visual noise.
- Collapse multi-span cells cleanly to $1$-column stack on mobile ($W < 640\text{ px}$).

- **Signature Colors (Main / Sub / Polarity)**: `main=#007aff`, `sub=#34c759`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`, with `nest` inside cells: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=modular)`. In seven measured works all cells are axis-aligned rectangles of unequal span, and every detected long edge is horizontal or vertical; four of seven have one largest hero cell. Cuts are not drawn: visibility is `gap` in all seven. Corners are rounded in six of seven. Four of seven add a nested level, an inset media panel inside the cell with the caption outside it (`cut_family=nest`). Spans, column counts and gutters via `@references/04-page-and-asset-production/layouts/bento-asymmetric-feature-grid` and `@references/03-detailed-style-definition/spacing-and-grid-systems/subgrid-card-alignment`; inner radii via `@references/03-detailed-style-definition/surfaces-and-elevation/concentric-corner-radius-nesting`. |
| **Fill** | Flat `solid field` cells close to the ground tone, carrying UI fragments, diagrams or an illustration that stays inside the cell: flat share is $0.95\text{–}0.99$ in five of seven, and five of seven are at least $96\%$ achromatic with chromatic accents under about $2\%$ of the area. Two of seven use saturated fills (one hero cell only; one work with a different saturated fill per cell). `gradient` appears once, on a hero cell. `photo`: Not specified. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=hairline, adjacency_mode=shared_unified)`, `@references/03-detailed-style-definition/color-systems/monochromatic-achromatic`. |
| **Face Relations** | *Adjacent*: Boundary = `gap` (seven of seven); `overlap` between cells never occurs. Difference = `shared` with a hairline outline (four of seven), `step` (one of seven, cells one lightness step above a dark ground) or `distinct` (two of seven). Junction = `T-stop` (seven of seven): neighbouring rows or columns split at different positions, so a gap ends on the gap it meets. Alternation: wide and narrow cells swap order on consecutive rows in two of seven; otherwise Not specified. *Non-adjacent*: Dominance = the hero cell by area (four of seven) or as sole carrier of a saturated fill (one of seven). Echo = one cell treatment repeated on all supporting cells (seven of seven). Balance = mass near the centre in five of seven, pulled toward the hero cell otherwise. Depth order: Not specified (no overlap). |

## Formula & Procedural Algorithm
```text
function render_bento_grid(container_W, cols = 4, gutter = 20, cells, r_out = 20, p = 24):
  unit = (container_W - gutter * (cols - 1)) / cols
  r_in = max(0, r_out - p)
  for c in cells:
    w = c.col_span * unit + (c.col_span - 1) * gutter
    h = c.row_span * unit + (c.row_span - 1) * gutter
    draw_rect(c.col * (unit + gutter), c.row * (unit + gutter), w, h, radius = r_out, border = 1, fill = ground_or_one_step)   // gutter stays as ground; cells never overlap
```
- **Density Guard**: Cap `1x1` cells at $\le 3$ data points; anchor with 1–2 `2x2` hero cells.

## Grounded References & Standards
- **Tonal Elevation Systems** tonal surface-container hierarchy.
- **Dual-Tier Enterprise Spacing Systems**, dual-tier component vs. layout spacing.
- **Measured sample of seven screen captures (two live product pages and five entries of a public layout gallery, accessed 2026)**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid, container gap and radius*.
