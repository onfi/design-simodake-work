# Style Deep-Dive: Neoplastic Primary Grid

`@references/02-rough-visual-competition/styles/neoplastic-primary-grid(contrast_floor=78, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.38, Radius: 0px, Border: 4px solid, Shadow: 0px, Chroma: 0.24, TypeRatio: 1.333, Media: 0.10, Motion: 0.15)`
- Strict orthogonal grid partitions defined by continuous black structural bars, pure primary red, yellow, and blue planes, and achromatic white, gray, and black balance.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/spacing-and-grid-systems/neoplastic-orthogonal-partition-grid`, `@references/03-detailed-style-definition/surfaces-and-elevation/thick-structural-bar-rule-framing`, `@references/03-detailed-style-definition/color-systems/neoclassical-triadic-primary`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `78` | Minimum luminance contrast for text inside primary and achromatic cells |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (strictly `0px` orthogonal intersections) |

## Formula & Procedural Algorithm
Recursive orthogonal subdivision splits the canvas along horizontal and vertical axes only ($\theta \in \{0^\circ, 90^\circ\}$) separated by uniform black bar width $w_{\text{bar}} \ge 4\text{ px}$:
$$A_{\text{primary}} \le 0.30 \cdot A_{\text{total}}, \quad A_{\text{achromatic}} \ge 0.70 \cdot A_{\text{total}}$$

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
