# Style Deep-Dive: Suprematist Floating Geometry

`@references/02-rough-visual-competition/styles/suprematist-floating-geometry(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.55, Radius: 0px, Border: 0px, Shadow: 0px, Chroma: 0.20, TypeRatio: 1.414, Media: 0.15, Motion: 0.35)`
- Pure non-objective geometric forms—rotated squares, crosses, circles, and thin bars—suspended in asymmetric dynamic equilibrium across expansive off-white spatial voids.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/monochrome-plus-single-signal`, `@references/03-detailed-style-definition/spacing-and-grid-systems/diagonal-axis-constructivist-grid`, `@references/04-page-and-asset-production/emphasis/whitespace-isolation-pedestal`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum luminance contrast for floating geometric planes and minimal captions |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (pure `0px` polygons or `50%` circles) |

## Formula & Procedural Algorithm
Dynamic asymmetric equilibrium balances the visual moment $M_i = A_i \cdot d_i$ of $N$ floating primitives around the canvas centroid $(x_c, y_c)$:
$$\sum_{i=1}^{N} A_i (\vec{p}_i - \vec{p}_c) \approx \vec{0}, \quad W_{\text{void}} \ge 0.50 \cdot (w \times h)$$

```text
function compose_suprematist_field(w, h, shapes):
  fill_canvas(oklch(0.97, 0.008, 90))
  for shape in shapes:
    rotate_about_center(shape, angle = shape.tilt_deg)
    render_flat_polygon(shape, stroke = none, shadow = none)
  verify_void_ratio(min_ratio = 0.50)
```

## Grounded References & Standards
- **Non-Objective Geometric Abstraction**, *Pure Form, Weightlessness & Spatial Void Equilibrium*.
- **Gestalt Principles of Grouping**, *Figure-Ground Tension in High-Whitespace Layouts*.
