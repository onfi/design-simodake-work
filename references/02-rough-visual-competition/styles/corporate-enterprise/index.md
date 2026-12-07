# Style Deep-Dive: Corporate & Enterprise

`@references/02-rough-visual-competition/styles/corporate-enterprise(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.35, Radius: 8px, Border: 1px, Shadow: 8px, Chroma: 0.12, TypeRatio: 1.200, Media: 0.25, Motion: 0.20)`
- **Color**: Cool slate/navy neutrals + trustworthy blue/indigo primary (`oklch(0.50 0.16 250)`) + strict 4-role semantic feedback colors.
- **Geometry**: Clean 2-tier elevation, explicit `1px` input/card boundaries, tabular numerals in all data/pricing matrices.

- Differentiate through razor-sharp microtypography, real interactive product tables, and consistent `24×24` optical iconography rather than generic stock imagery.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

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
