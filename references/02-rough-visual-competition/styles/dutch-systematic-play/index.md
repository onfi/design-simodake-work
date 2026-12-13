# Style Deep-Dive: Dutch Systematic Play

`@references/02-rough-visual-competition/styles/dutch-systematic-play(contrast_floor=75, radius_scale=0.5)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.30, Radius: 2px, Border: 2px solid, Shadow: 0, Chroma: 0.28, TypeRatio: 1.333, Media: 0.42, Motion: 0.38)`
- **Concept & Tone**: Irreverent yet rigorously engineered typographic playfulness: strict modular grids intentionally punctured by bright primary color blocks, rotated overlays, crisp geometric rules, and witty visual-verbal puns.
- **Color & Polarity**: Bright archival paper (`oklch(0.97 0.006 95)`) and deep ink (`oklch(0.15 0.01 255)`) colliding with saturated primary/secondary blocks—signal red (`oklch(0.58 0.24 27)`), cobalt (`oklch(0.52 0.22 260)`), and canary (`oklch(0.88 0.19 98)`).
- **Typography**: Crisp *Neo-Grotesque System* and *Condensed Compressed Headlines* that alternate between disciplined tabular columns and playful diagonal or stacked interventions.
- **Companion Techniques**: `@references/03-detailed-style-definition/spacing-and-grid-systems/twelve-column-swiss-modular`, `@references/03-detailed-style-definition/spacing-and-grid-systems/broken-deconstructed-overlap-grid`, `@references/03-detailed-style-definition/color-systems/constructivist-red-black-white`.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/neo-grotesque-system`, `@references/03-detailed-style-definition/typography/condensed-compressed-headline`, `@references/03-detailed-style-definition/color-systems/neoclassical-triadic-primary`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`, `@references/04-page-and-asset-production/layouts/expressive-spatial-layered`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#e64818`, `sub=#1e40af`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $60$–$100$ | `75` | Minimum luminance contrast for overlaid typographic blocks |
| `radius_scale` | multiplier | $0.0$–$1.5$ | `0.5` | Corner radius multiplier for geometric punch-out badges |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho` + `nest` (modular grid punctured by rotated overlay blocks): `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=modular)`; base grid via `@references/03-detailed-style-definition/spacing-and-grid-systems/twelve-column-swiss-modular`, `@references/03-detailed-style-definition/spacing-and-grid-systems/broken-deconstructed-overlap-grid`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`, and `@references/04-page-and-asset-production/layouts/expressive-spatial-layered`. Visibility: `visible rule` (`2px` solid rules) and `gap`. |
| **Fill** | Dominant face is `solid field` (bright archival paper); supporting faces are `solid field` (saturated primary/secondary color blocks) and `type only` (tabular neo-grotesque columns and diagonal interventions). `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=rule_hairline, adjacency_mode=strict_distinct)`, `@references/03-detailed-style-definition/color-systems/constructivist-red-black-white`. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (rotated primary color blocks over grid modules) or `gap`; Difference = `distinct` (saturated primary/secondary punches against archival paper); Alternation, Junction: Not specified. *Non-adjacent*: Dominance = archival paper ground by area; Echo = primary color blocks and diagonal angles recur across disrupted cells; Balance = `asymmetric counterweight`; Depth order = rotated color blocks sit above the base typographic grid. |

## Formula & Procedural Algorithm
Systematic grid with controlled disruption ratio $\rho \in [0.15, 0.30]$ where $\rho$ fraction of modules receive an angular/color intervention $\theta_k \in \{-15^\circ, +15^\circ\}$:
$$N_{\text{disrupt}} = \lfloor \rho \cdot N_{\text{modules}} \rfloor$$

```text
function render_systematic_play(cols = 12, rows = 8, disrupt_ratio = 0.22):
  grid = build_modular_grid(cols, rows, gutter = 12)
  draw_base_typography(grid, font = "neo-grotesque", align = "left")
  for cell in sample_cells(grid, count = floor(disrupt_ratio * cols * rows)):
    draw_color_punch(cell, fill = pick_primary_block(), rotate_deg = pick([-15, 15]))
```

## Grounded References & Standards
- **Post-War European Graphic Systems**, *Modular Grids with Expressive Typographic Intervention*.
- **WCAG 2.2 / APCA Contrast Standards**, *Maintaining Legibility Across Overlapping Color Blocks*.
