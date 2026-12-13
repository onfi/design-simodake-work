# Style Deep-Dive: Neoplastic Primary Grid

`@references/02-rough-visual-competition/styles/neoplastic-primary-grid(contrast_floor=78, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.38, Radius: 0px, Border: 4px solid, Shadow: 0px, Chroma: 0.24, TypeRatio: 1.333, Media: 0.10, Motion: 0.15)`
- Strict orthogonal grid partitions defined by continuous black structural bars, pure primary red, yellow, and blue planes, and achromatic white, gray, and black balance.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/surfaces-and-elevation/thick-structural-bar-rule-framing`, `@references/03-detailed-style-definition/color-systems/neoclassical-triadic-primary`, `@references/03-detailed-style-definition/typography/geometric-sans-constructivist`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#d4271d`, `sub=#1d335e`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `78` | Minimum luminance contrast for text inside primary and achromatic cells |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (strictly `0px` orthogonal intersections) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho` only: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=modular)`; in all seven measured works edges within $10^\circ$ of horizontal or vertical carry $0.85\text{–}0.98$ of edge energy and every long edge runs at $0^\circ$ or $90^\circ$. Visibility = `visible rule` (black bars along the cuts, five of seven) or `color-field edge` (fields meeting with no bar, two of seven). Cells are unequal rectangles; about seven to twelve per plane in six works and about forty in one. Split ratios and bar weights via `@references/03-detailed-style-definition/spacing-and-grid-systems/neoplastic-orthogonal-partition-grid`; layout realization via `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`. |
| **Fill** | Flat `solid field` in every cell; `photo`, `gradient`, `pattern`: absent from the sample. Cells are white or pale grey, black, or one saturated hue ($C \approx 0.12\text{–}0.21$). Red, yellow, and blue appear together in four of seven measured works and two of the three in two more; a hue outside these (grey-green, violet) appears in two. Achromatic area reaches $70\%$ in three of seven; the largest field is a light neutral in five and a single chromatic plane in two. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=heavy_rule, adjacency_mode=strict_distinct)`, `@references/03-detailed-style-definition/color-systems/neoclassical-triadic-primary`. |
| **Face Relations** | *Adjacent*: Boundary = `rule` (five of seven) or `field edge` (two of seven); never `overlap` or `gap`. Difference = `distinct` between a chromatic cell and its neighbours (boundary-weighted mean $\Delta L \approx 0.3\text{–}0.65$ in six of seven); neutral cells may be `shared`, told apart only by the bar (all five barred works). Junction = `T-stop` in all seven, with `through` crossings beside them in three. Alternation: Not specified. *Non-adjacent*: Dominance = one cell by area, neutral in five of seven and chromatic in two. Echo = in barred works each hue sits in one cell or one group of neighbouring cells; hues recur across the plane only in the small-cell work. Balance = `asymmetric counterweight`; chromatic cells lie on the edge or in a corner of the plane in all five barred works, the mass centroid sits more than $0.1$ from the centre in four of seven, and none is mirror-symmetric. Depth order: none (no overlap in any measured work). |

## Formula & Procedural Algorithm
Recursive orthogonal subdivision splits the canvas along horizontal and vertical axes only ($\theta \in \{0^\circ, 90^\circ\}$) separated by uniform black bar width $w_{\text{bar}} \ge 4\text{ px}$:
The chromatic share is not capped at a minority: measured works range from about a tenth to about three fifths of the area, and a single chromatic plane may be the largest cell:
$$0.10 \cdot A_{\text{total}} \le A_{\text{chromatic}} \le 0.60 \cdot A_{\text{total}}$$

```text
function partition_neoplastic_grid(rect, depth = 0, max_depth = 3):
  if depth >= max_depth:
    fill_cell(rect, palette = weighted_choice(["#FFFFFF", "#E8E8E4", "#D62828", "#F7C911", "#1D4ED8"]))
    return
  split_vertical = (depth mod 2 == 0)
  ratio = asymmetric_ratio(0.32, 0.68)
  left, right = split_with_bar(rect, split_vertical, ratio, bar_w = 4, bar_color = "#111111")
  partition_neoplastic_grid(left, depth + 1, max_depth)
  partition_neoplastic_grid(right, depth + 1, max_depth)
```

## Grounded References & Standards
- **Neoplasticism & Orthogonal Abstraction**, *Horizontal-Vertical Equilibrium & Primary-Achromatic Dualism*.
- **CSS Grid & Subgrid Specification**, *Explicit Track Line Partitioning*.
- **Measured sample of seven painting reproductions (1920–1935, two painters) from an open image repository**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid*.
