# Style Deep-Dive: Newspaper Broadsheet Grid

`@references/02-rough-visual-competition/styles/newspaper-broadsheet-grid(contrast_floor=90, radius_scale=0.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.24, Radius: 0px, Border: 1px, Shadow: 0, Chroma: 0.02, TypeRatio: 1.414, Media: 0.35, Motion: 0.05)`
- **Color & Polarity**: Newsprint off-white (`oklch(0.95 0.012 85)`) with dense carbon-black ink (`oklch(0.15 0.005 85)`) and optional single editorial crimson rule. Body APCA $|L^c| \ge 90$.
- **Typography**: High-contrast *Modern Serif* display masthead ($r = 1.414$), *Transitional Serif* justified body columns, and condensed sans-serif datelines/kickers.
- **Spatial Rhythm**: Multi-column broadsheet (`4–6` columns on desktop) separated by `1px` vertical column rules and `2px–4px` horizontal section bars.
- **Companion Techniques**: `@references/03-detailed-style-definition/spacing-and-grid-systems/vertical-baseline-rhythm`, `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`, `@references/03-detailed-style-definition/typography/editorial-serif-contrast`, `@references/03-detailed-style-definition/surfaces-and-elevation/flat-hairline-border-system`, `@references/04-page-and-asset-production/layouts/newspaper-broadsheet-column-grid`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#1c1a17`, `sub=#c0392b`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | `80–105` | `90` | Minimum newsprint ink-on-paper luminance contrast floor |
| `radius_scale` | multiplier | `0.0–0.2` | `0.0` | Multiplier applied to frame corners (sharp broadsheet edges) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=modular)`. In seven measured front pages every long edge is horizontal or vertical. All seven open with a full-width masthead band (centred nameplate; small boxed side panels in six) and a dateline strip closed by horizontal rules, then divide the rest into narrow vertical columns of justified text. Visibility is `visible rule`: thin vertical rules between columns (confirmed in six of seven) and short horizontal rules between stories (seven of seven). A headline spanning several columns occurs in four of seven; the other three use only column-width headline stacks. Column counts and widths via `@references/03-detailed-style-definition/spacing-and-grid-systems/editorial-multi-column-flow`, `@references/04-page-and-asset-production/layouts/newspaper-broadsheet-column-grid`, and `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`. |
| **Fill** | `type only` on one paper ground in all seven; ink exists only as type and rules. `photo` (halftone) appears in three of seven and stays a minor share of the page; one work carries a line drawing instead. No tinted panels and no reversed blocks occur. Paper tint and spot colour: Not specified (all measured reproductions are greyscale). `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=hairline, adjacency_mode=shared_unified)`, `@references/03-detailed-style-definition/surfaces-and-elevation/flat-hairline-border-system`, `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`. |
| **Face Relations** | *Adjacent*: Boundary = `rule` (columns, masthead, dateline); `overlap` never occurs. Difference = `shared`: all columns keep the same ground and are told apart only by the rule. Junction = `T-stop` (six of seven): story rules end on column rules, and column rules end under spanning headlines and pictures; no rule crosses another. Alternation: none observed. *Non-adjacent*: Dominance = by type size and span, masthead first and banner headline second (four of seven); without a banner nothing dominates below the masthead (three of seven). Echo = the same headline-stack pattern recurs at the heads of columns that do not touch (seven of seven). Balance = `symmetric` masthead in all seven with the mass centroid near the centre; one large picture pulls it off-centre in one. Depth order: Not specified (no overlap). |

## Formula & Procedural Algorithm
- **Column & Rule Geometry**: $N_{\text{cols}} = \max(1, \lfloor W_{\text{canvas}} / 220 \rfloor)$; vertical `1px` rule placed at midpoint $x_i + W_{\text{col}} + \frac{g}{2}$ of each gutter $g = 24\text{ px}$.
```text
function render_broadsheet(canvas_W, articles, gutter = 24):
  N_cols = clamp(floor(canvas_W / 220), 1, 6)
  col_W = (canvas_W - (N_cols - 1) * gutter) / N_cols
  for i in range(1, N_cols):
    x_rule = i * col_W + (i - 0.5) * gutter
    draw_vertical_rule(x_rule, stroke_px = 1, alpha = 0.25)   // a rule stops under any headline or picture spanning its gutter (T-stop), then resumes below
  flow_articles_into_columns(articles, col_W, dropcap_lines = 3)
```

## Grounded References & Standards
- **Allen Hurlburt (1977)**, *Layout: The Design of the Printed Page* (modular broadsheet grids and column rules).
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design* (multi-column editorial hierarchy).
- **Measured sample of seven broadsheet front-page reproductions (1893–1938) from an open image repository**, *colour fields by area, lightness distribution, edge-direction spectrum, line-like share of ink, lightness difference across field boundaries, mass centroid*.
