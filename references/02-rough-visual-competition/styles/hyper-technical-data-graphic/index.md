# Style Deep-Dive: Hyper-Technical Data Graphic

`@references/02-rough-visual-competition/styles/hyper-technical-data-graphic(contrast_floor=80, radius_scale=0.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.18, Radius: 0px, Border: 1px solid, Shadow: 0, Chroma: 0.18, TypeRatio: 1.150, Media: 0.30, Motion: 0.35)`
- **Concept & Tone**: Ultra-dense, precision-engineered informational graphic system combining multi-axis schematics, hairline callout leaders, micro-tabular indices, and synchronized telemetry readouts on a surgical grid.
- **Color & Polarity**: Sterile drafting alabaster (`oklch(0.97 0.004 240)`) or dark instrument slate (`oklch(0.14 0.015 245)`) with colorblind-safe categorical ink accents (`oklch(0.62 0.18 245)`, `oklch(0.68 0.17 45)`).
- **Typography**: *Dense Tabular Numeric UI* and *Technical Developer Monospace* with strict `0.06em` micro-labels and `0px` corner precision.
- **Companion Techniques**: `@references/03-detailed-style-definition/spacing-and-grid-systems/hyper-dense-annotated-margin-grid`, `@references/03-detailed-style-definition/typography/dense-tabular-numeric-ui`, `@references/03-detailed-style-definition/color-systems/data-categorical-colorblind-safe`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $70$–$105$ | `80` | Minimum luminance contrast for micro-annotations and axis ticks |
| `radius_scale` | multiplier | $0.0$–$0.5$ | `0.0` | Corner radius multiplier (strictly orthogonal `0px` by default) |

## Formula & Procedural Algorithm
Orthogonal callout leader path from anchor $(x_a, y_a)$ to margin annotation $(x_m, y_m)$ via $45^\circ$ elbow $(x_e, y_e)$:
$$x_e = x_a + \text{sgn}(x_m - x_a) \cdot |y_m - y_a|, \quad y_e = y_m$$

```text
function render_hyper_technical_graphic(canvas_W, canvas_H, grid_step = 8):
  draw_subdivision_grid(step = grid_step, stroke = 0.5, alpha = 0.18)
  for node in schematic_nodes:
    elbow = compute_45deg_elbow(node.anchor, node.margin_target)
    draw_polyline([node.anchor, elbow, node.margin_target], stroke = 1)
    draw_tabular_callout(node.margin_target, font = "tabular-mono", size = 11)
```

## Grounded References & Standards
- **Technical Cartography & Engineering Schematics**, *Leader-Line Routing & Micro-Scale Legibility*.
- **Colorblind-Safe Categorical Palettes**, *Perceptual Separation in Multi-Series Data*.
