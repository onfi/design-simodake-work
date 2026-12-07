# Style Deep-Dive: Mandala Cosmic Editorial

`@references/02-rough-visual-competition/styles/mandala-cosmic-editorial(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.24, Radius: 9999px, Border: 1px hairline, Shadow: 0px, Chroma: 0.16, TypeRatio: 1.333, Media: 0.50, Motion: 0.25)`
- Concentric, radially symmetric editorial system inspired by cosmological diagrams and sacred geometry, pairing orbital typographic rings with fine-line guilloche curves and dense encyclopedic captions.
- **Recommended Phase 3/4 Companions**: `@references/04-page-and-asset-production/layouts/mandala-radial-editorial-spread`, `@references/04-page-and-asset-production/vectors/generative-lissajous-and-guilloche`, `@references/03-detailed-style-definition/typography/words-in-freedom-radial-scatter`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum luminance contrast for radial labels and editorial text |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (orbital rings scale with `9999px`) |

## Formula & Procedural Algorithm
Concentric ring radii $r_k$ and angular placement $\theta_{k,j}$ for $N_k$ editorial nodes on ring $k$:
$$r_k = r_0 + k \cdot \Delta r, \quad (x_{k,j}, y_{k,j}) = \big(c_x + r_k \cos\theta_{k,j},\; c_y + r_k \sin\theta_{k,j}\big), \quad \theta_{k,j} = \frac{2\pi j}{N_k}$$

```text
function layout_mandala_editorial(center_x, center_y, rings = 4, r0 = 80, dr = 64):
  draw_central_emblem(center_x, center_y, radius = r0 * 0.7)
  for k in range(1, rings + 1):
    r_k = r0 + k * dr
    draw_hairline_circle(center_x, center_y, r_k, stroke = 1)
    nodes = get_ring_entries(k)
    for j, node in enumerate(nodes):
      theta = (2 * PI * j) / len(nodes)
      place_node(node, center_x + r_k * cos(theta), center_y + r_k * sin(theta))
```

## Grounded References & Standards
- **Cosmological Diagramming & Radial Grids**, *Concentric Hierarchy & Angular Symmetry*.
- **Parametric Guilloche & Lissajous Geometry**, *Harmonic Line-Weight Precision*.
