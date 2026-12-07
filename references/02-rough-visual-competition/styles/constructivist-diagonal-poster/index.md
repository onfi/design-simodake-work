# Style Deep-Dive: Constructivist Diagonal Poster

`@references/02-rough-visual-competition/styles/constructivist-diagonal-poster(contrast_floor=82, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.25, Radius: 0px, Border: 3px solid, Shadow: 0px, Chroma: 0.24, TypeRatio: 1.618, Media: 0.35, Motion: 0.45)`
- Structural poster geometry anchored by a $30^\circ$–$45^\circ$ diagonal axis, stark vermilion-black-bone triad, heavy geometric rule bars, and bold constructivist sans-serif wedges.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/constructivist-red-black-white`, `@references/03-detailed-style-definition/spacing-and-grid-systems/diagonal-axis-constructivist-grid`, `@references/04-page-and-asset-production/vectors/constructivist-wedge-and-circle`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $65$–$105$ | `82` | Minimum luminance contrast for vermilion and black poster planes |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (`0px` for bars and wedges, `50%` for discs) |

## Formula & Procedural Algorithm
The canvas $\Omega = [0,1]^2$ partitions into light/dark fields with a piercing wedge, disc, and **high-contrast monochrome photomontage / typophoto cutout** $\mathcal{P}$, while typographic elements $\mathcal{T}$ are decoupled ($\operatorname{fill}(T_j)=\emptyset$, $\operatorname{border}(T_j)=\emptyset$) and combine **directional coupling** along local geometric thrusts ($\theta_T \in [\theta_d - 20^\circ, \theta_d]$) with **orthogonal ($0^\circ / 90^\circ$) functional anchors** via `@references/00-aesthetics/geometry-typography-coupling`—never tilting all text to a single rigid angle:
$$C_{\text{signal}} = \text{oklch}(0.56, 0.24, 26), \quad C_{\text{paper}} = \text{oklch}(0.94, 0.02, 85), \quad C_{\text{ink}} = \text{oklch}(0.14, 0.01, 260)$$

```text
function build_constructivist_poster(w, h, axis_deg = 35):
  fill_canvas(oklch(0.94, 0.02, 85))
  draw_diagonal_bar(angle = axis_deg, thickness = h * 0.06, color = oklch(0.14, 0.01, 260))
  draw_wedge(tip = (w * 0.62, h * 0.45), angle = axis_deg, color = oklch(0.56, 0.24, 26))
  draw_disc(cx = w * 0.28, cy = h * 0.35, r = min(w, h) * 0.18, color = oklch(0.14, 0.01, 260))
  set_display_type(angle = axis_deg, weight = 800, tracking = "-0.03em")
```

## Grounded References & Standards
- **1920s Constructivist Graphic Design**, *Utilitarian Geometry, Photomontage & Triadic Print Ink*.
- **OKLCH Perceptual Color Space**, *Chroma-Balanced Signal Red & Warm Paper Ground*.
