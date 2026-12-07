# Style Deep-Dive: Blueprint & CAD Schematic

`@references/02-rough-visual-competition/styles/blueprint-cad-schematic(contrast_floor=80, radius_scale=0.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.32, Radius: 0px, Border: 1px, Shadow: 0, Chroma: 0.14, TypeRatio: 1.200, Media: 0.30, Motion: 0.10)`
- **Color & Polarity**: Deep cyan-navy drafting ground (`oklch(0.24 0.08 245)`) or crisp vellum-white (`oklch(0.97 0.01 230)`) with high-contrast drafting ink (`oklch(0.95 0.02 220)` or `oklch(0.20 0.06 245)`) and single technical-amber callout (`oklch(0.78 0.16 75)`). Body APCA $|L^c| \ge 80$.
- **Typography**: Technical monospace and geometric sans-serif; tabular numerals (`tnum`), uppercase micro-labels (`10px–11px`), and explicit dimension callouts ($r = 1.200$).
- **Spatial Rhythm**: Exposed ortho-grid (`8px` minor, `64px` major), `1px` crosshair registration marks at intersections, and leader-line annotations.
- **Companion Techniques**: `@references/03-detailed-style-definition/spacing-and-grid-systems/twelve-column-swiss-modular`, `@references/03-detailed-style-definition/surfaces-and-elevation/flat-hairline-border-system`, `@references/03-detailed-style-definition/typography/dense-tabular-numeric-ui`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | `65–100` | `80` | Minimum body/schematic line luminance contrast floor |
| `radius_scale` | multiplier | `0.0–0.5` | `0.0` | Multiplier applied to corner radius (locked sharp by default) |

## Formula & Procedural Algorithm
- **Grid & Registration**: Major grid pitch $G_{\text{major}} = 8 \times G_{\text{minor}}$ with $G_{\text{minor}} = 8\text{ px}$; crosshair tick length $\ell = 4\text{ px}$ at every $(i \cdot G_{\text{major}}, j \cdot G_{\text{major}})$ vertex.
```text
function render_cad_schematic(canvas_W, canvas_H, G_minor = 8, G_major = 64):
  draw_ortho_grid(canvas_W, canvas_H, step = G_minor, alpha = 0.08)
  draw_ortho_grid(canvas_W, canvas_H, step = G_major, alpha = 0.22)
  for x in range(0, canvas_W, G_major):
    for y in range(0, canvas_H, G_major):
      draw_crosshair(x, y, arm_len = 4, stroke_px = 1)
  draw_dimension_leaders(anchor_boxes, offset = 16, tick = "45deg")
```

## Grounded References & Standards
- **ISO 128**, *Technical Drawings — General Principles of Presentation* (line weights, projection, and dimensioning).
- **Edward Tufte (1990)**, *Envisioning Information* (micro/macro readings and layering).
