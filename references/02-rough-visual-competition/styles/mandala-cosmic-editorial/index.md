# Style Deep-Dive: Mandala Cosmic Editorial

`@references/02-rough-visual-competition/styles/mandala-cosmic-editorial(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.24, Radius: 9999px, Border: 1px hairline, Shadow: 0px, Chroma: 0.16, TypeRatio: 1.333, Media: 0.50, Motion: 0.25)`
- Concentric, radially symmetric editorial system inspired by cosmological diagrams and sacred geometry, pairing orbital typographic rings with fine-line guilloche curves and dense encyclopedic captions.
- **Recommended Phase 3/4 Companions**: `@references/04-page-and-asset-production/vectors/generative-lissajous-and-guilloche`, `@references/03-detailed-style-definition/typography/words-in-freedom-radial-scatter`, `@references/03-detailed-style-definition/color-systems/triadic-tetradic`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#1c3f8c`, `sub=#d6a738`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum luminance contrast for radial labels and editorial text |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (orbital rings scale with `9999px`) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `polar`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=polar)`; concentric circles enclose a central figure, and may enclose a square with four T-shaped gates that is itself divided into triangular colour fields toward the four or eight directions; a three-by-three grid variant exists. Ring boundaries are `visible rule`, drawn as ornamented bands rather than hairlines. Ring widths, sector counts, and angles come from `@references/04-page-and-asset-production/layouts/mandala-radial-editorial-spread`. |
| **Fill** | Centre face holds the principal emblem, set apart by its own circle. Directional faces take `solid field` colours keyed to direction (white, yellow, red, green, with blue as a fifth); ring bands take `pattern`. Editorial variants use strong warm colours with black, blue, green, and white, or white and orange ink on a black ground with dense type, following `@references/03-detailed-style-definition/color-systems/triadic-tetradic(contrast_floor=75, scale_factor=1.0)` for multi-hue directional separation. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=heavy_rule, adjacency_mode=strict_distinct)`. |
| **Face Relations** | *Adjacent*: Boundary = `rule` (the ring bands); rings follow one another with no gap. Difference = `distinct` between directional fields, each taking its own direction colour. Alternation, Junction between radial and ring cuts: Not specified. *Non-adjacent*: Dominance = the centre; rank falls from centre outward, with surrounding figures in counts of four, eight, and multiples of eight. Balance = `radial`, mirrored on the cardinal directions. Echo = the same diagram or emblem may repeat on both sides of the centre. Depth order: overlaid triangles and radiating lines sit above the ring ground. |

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
- **Encyclopedic and art-historical accounts of the structure of painted mandala diagrams**, *enclosing circles, gated square, banded ring boundaries, direction-keyed colours, centre-outward rank, radial balance*.
- **Conference paper (2010) and exhibition reviews (2011) on a Japanese book and poster designer's use of mandala structure**, *symmetric placement, central diagram with repeated flanking diagrams, radiating and orbiting overlaid lines, five-colour principle, dense type on dark ground*.
