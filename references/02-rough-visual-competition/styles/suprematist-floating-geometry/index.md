# Style Deep-Dive: Suprematist Floating Geometry

`@references/02-rough-visual-competition/styles/suprematist-floating-geometry(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.55, Radius: 0px, Border: 0px, Shadow: 0px, Chroma: 0.20, TypeRatio: 1.414, Media: 0.15, Motion: 0.35)`
- Pure non-objective geometric forms—rotated squares, crosses, circles, and thin bars—suspended in asymmetric dynamic equilibrium across expansive off-white spatial voids.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/monochrome-plus-single-signal`, `@references/03-detailed-style-definition/spacing-and-grid-systems/diagonal-axis-constructivist-grid`, `@references/04-page-and-asset-production/emphasis/whitespace-isolation-pedestal`, `@references/03-detailed-style-definition/typography/geometric-sans-constructivist`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes`, `@references/04-page-and-asset-production/layouts/suprematist-floating-plane-layout`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#1b3d8f`, `sub=#d42b23`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum luminance contrast for floating geometric planes and minimal captions |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (pure `0px` polygons or `50%` circles) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | No partition of the plane: closed shapes float on one continuous ground, `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=nest, partition_mode=undivided)` with each frame free to rotate (`diag` edge directions). In seven measured works, six leave the ground continuous and one packs the planes edge to edge; edges within $10^\circ$ of horizontal or vertical carry under a quarter of edge energy in five, while two are largely or fully axis-aligned. Shapes share one tilted direction and its perpendicular in two works and take unrelated angles in two. Visibility = `color-field edge`; outlines and drawn dividing rules appear in none of the seven, though thin bars and hairlines occur as shapes in all. Discs or arcs join the rectangles in five. Placement and weights via `@references/04-page-and-asset-production/layouts/suprematist-floating-plane-layout`. |
| **Fill** | Flat `solid field` shapes on a `void` ground. The ground holds at least half the area in five of seven measured works; it is light in six and black in one. Shapes use three or more hues (sets drawn from blue, yellow, red, and green) beside black in five of seven and stay near-achromatic in two; highest field chroma $C \approx 0.11\text{–}0.20$ in six. `photo`, `gradient`, `pattern`: absent from the sample. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=none, adjacency_mode=strict_distinct)`, `@references/03-detailed-style-definition/color-systems/triadic-tetradic`. |
| **Face Relations** | *Adjacent*: Boundary = `gap` (shapes separated by ground, five of seven) together with `overlap` (some shapes overlap in all seven; one work overlaps throughout). Difference = `distinct` (boundary-weighted mean $\Delta L \approx 0.33\text{–}0.37$ in three of seven; $0.18\text{–}0.24$ in four, where one pale shape lies on a pale ground or the ground is mottled). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = one shape far larger than the rest (four of seven); one work has clusters with no dominant shape. Echo = the same few colours recur on shapes that do not touch (five of seven). Balance = `asymmetric counterweight` (six of seven; one is mirror-symmetric), with the mass centroid within $0.1$ of the centre in five. Depth order = small shapes and hairlines above the largest shape (three of seven); otherwise Not specified. |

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
- **Measured sample of seven painting reproductions (1915–1920s, three painters) from an open image repository**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid*.
