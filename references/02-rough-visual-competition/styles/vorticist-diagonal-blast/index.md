# Style Deep-Dive: Vorticist Diagonal Blast

`@references/02-rough-visual-competition/styles/vorticist-diagonal-blast(contrast_floor=85, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.22, Radius: 0px, Border: 0px, Shadow: 0px, Chroma: 0.10, TypeRatio: 1.618, Media: 0.25, Motion: 0.55)`
- Sharp, angular compositions built from many crossing diagonals at several different angles, whose angular polygonal shards overlap and pack toward the centre of the plane, with heavy uppercase polemic banners set on a diagonal. Tones are close and muted; strong black-against-light is kept for two-tone print work.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/earth-mineral-organic`, `@references/03-detailed-style-definition/typography/uppercase-italic-polemic-banner`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes`, `@references/04-page-and-asset-production/layouts/diagonal-poster-agitation-layout`, `@references/04-page-and-asset-production/vectors/vorticist-razor-diagonal-rays`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#e04882`, `sub=#111111`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $65$–$105$ | `85` | Minimum luminance contrast between banner type and the ground it crosses |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (strictly `0px` acute vertices) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `diag`, many directions at once: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=diag)`; in seven measured works, edges within $10^\circ$ of horizontal or vertical carry under a fifth of edge energy in five, and long straight edges run at five to ten distinct oblique angles per work rather than along one axis. Faces are angular polygons formed by crossing diagonals; a fan of rays from a single apex (`wedge`) appears in none of the seven, and arcs join the diagonals in two. Visibility = `visible rule` in printed and drawn works, `color-field edge` in painted ones. A cover-type face may carry one diagonal direction only. Ratios via `@references/03-detailed-style-definition/spacing-and-grid-systems/vorticist-acute-wedge-grid`; poster-type compositions pair with `@references/04-page-and-asset-production/layouts/diagonal-poster-agitation-layout`. |
| **Fill** | Flat `solid field` in six or seven tonal steps rather than two or three large fields. Measured chroma is low throughout (no field above $C = 0.11$), with hue held to an ochre-to-yellow band in five of seven, one muted pink-red ground, and two near-achromatic works; reproductions of aged originals may understate the original chroma. A cover-type face may be `type only` (heavy black capitals crossing a flat ground). `@references/03-detailed-style-definition/color-systems/earth-mineral-organic`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, adjacency_mode=tonal_step)`. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` between angular shards (four of seven) and `field edge`. Difference = `step`: touching fields are close in lightness (boundary-weighted mean $\Delta L \approx 0.15\text{–}0.25$ in six of seven; about a third of boundary length under $0.1$ in four); strong dark-against-light occurs only in the two-tone prints. Alternation, Junction: Not specified. *Non-adjacent*: Balance = mass centred (centroid within the middle of the plane in all seven), with shards packed toward the centre and plainer ground at the margins in three. Echo = the same few tones recur on shards that do not touch. Depth order: Not specified. |

## Formula & Procedural Algorithm
Chords $\gamma_k$ cross $\Omega$ at $n \ge 5$ distinct oblique angles $\theta_k$, each at least $10^\circ$ away from horizontal and vertical, and the polygonal shards they carve are weighted toward the centre $\mathbf{c}$:
$$\gamma_k = \{\mathbf{p}_k + t(\cos\theta_k, \sin\theta_k)\}, \quad \min(\theta_k \bmod 90^\circ,\; 90^\circ - \theta_k \bmod 90^\circ) \ge 10^\circ, \quad \|\bar{\mathbf{m}} - \mathbf{c}\| \le 0.10$$
where $\bar{\mathbf{m}}$ is the centroid of all non-ground area. Touching shards step in lightness rather than oppose: $0.04 \le |\Delta L| \le 0.25$.

```text
function compose_angular_shards(w, h, n_angles = 6, n_shards = 14):
  angles = pick_distinct_oblique_angles(n_angles, min_gap_from_axis = 10)   // no single dominant axis
  tones  = tonal_ramp(hue_band = [60, 100], chroma_max = 0.11, steps = 6)     // muted, close tones plus one dark
  fill_canvas(tones.lightest)
  for i in 0 .. n_shards - 1:
    shard = polygon_from_chords(centre_bias = 0.6, edge_angles = sample(angles, 3))
    draw_polygon(shard, fill = step_from_neighbours(tones, shard, min_dL = 0.04, max_dL = 0.25), z = i)   // later shards overlap earlier ones
  assert distance(mass_centroid(), (0.5, 0.5)) <= 0.10
  place_polemic_banner(text = "PRIMARY_HEADLINE", angle = one_of(angles), uppercase = true, weight = 900)
```
- **Print Variant**: two-tone work (black on one flat ground) may use full dark-against-light contrast and drawn dark lines along the cuts.

## Grounded References & Standards
- **Early Modernist Geometric Abstraction**, *Machine-Age Angularity & Vortex Composition*.
- **W3C WCAG 2.2 / APCA**, *Heavy Display Type Contrast Over Diagonal Geometric Grounds*.
- **Museum term glossaries and movement overviews of 1914 British angular abstraction**, *reliance on diagonals, hard-edged mechanical line, flat planes in clashing colour, forms turning about a still centre*.
- **Scholarly introductions and typographic studies of the movement's 1914 periodical**, *oversized black capitals set diagonally on a flat single-colour cover, heavy grotesque display type, abrupt size contrast*.
- **Museum collection record of a two-colour woodcut composition (1910s)**, *two-colour printing and light/dark opposition between neighbouring planes*.
- **Measured sample of seven reproductions (two periodical covers, one drawing, four abstract compositions, c. 1912–1915) from an open image repository**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid*.
