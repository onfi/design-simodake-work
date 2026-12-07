# Logo: Geometric Emblem Crest

`@references/03-detailed-style-definition/logos/geometric-emblem-crest(symmetry_order=2, border_weight_ratio=0.06)`

## Intent & Definition
- Enclosed shield, seal, or architectural crest uniting a central symbol with a bounding perimeter frame.
- Projects institutional permanence, heritage, or certification authority while maintaining crisp vector silhouette.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `symmetry_order` | integer | $1, 2, 4, 6$ | `2` | Bilateral or rotational symmetry fold count |
| `border_weight_ratio` | ratio | $0.04$–$0.10$ | `0.06` | Outer frame stroke relative to crest width |

## Formula & Procedural Algorithm
Inner symbol bounding radius $R_{\text{inner}}$ respects optical breathing room inside the outer frame $R_{\text{outer}}$:
$$R_{\text{inner}} = R_{\text{outer}} - w_{\text{border}} - 1.5 \cdot w_{\text{border}}$$

```text
function build_geometric_crest(outer_polygon, inner_symbol, symmetry = 2):
  frame = stroke_to_path(outer_polygon, width = 0.06 * width(outer_polygon))
  core = center_optical_mass(inner_symbol, frame)
  return unite_symmetric(frame, core, fold = symmetry)
```

## Grounded References & Standards
- **Hermann Weyl (1952)**, *Symmetry*.
- **ISO 9186**, *Graphical Symbols — Test Methods for Comprehensibility*.
