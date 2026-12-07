# Surface & Elevation: Concentric Corner Radius Nesting
`@references/03-detailed-style-definition/surfaces-and-elevation/concentric-corner-radius-nesting(...)`

## Intent & Definition
Concentric corner radius nesting ensures that nested rounded containers share a common center of curvature. By subtracting the padding gap from the outer radius, inner elements maintain uniform visual thickness around corners and avoid awkward pinching or flaring.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Outer Corner Radius | $R_{\text{out}}$ | $12 - 32\,\text{px}$ | Radius of the parent container |
| Nesting Padding | $p$ | $4 - 16\,\text{px}$ | Uniform gap between outer and inner edges |
| Inner Corner Radius | $R_{\text{in}}$ | $\max(0, R_{\text{out}} - p)$ | Concentric radius of child container |
| Minimum Inner Radius | $R_{\min}$ | $0 - 4\,\text{px}$ | Clamp floor when $p \ge R_{\text{out}}$ |

## Formula & Procedural Algorithm
To share the exact same arc center $(x_c, y_c)$ at distance $p$ inward from the outer boundary, the inner radius $R_{\text{in}}$ must satisfy:
$$R_{\text{in}} = \max\left(R_{\min},\; R_{\text{out}} - p\right)$$
For multi-level nesting at depth $k$ with paddings $p_1, \dots, p_k$:
$$R_k = \max\left(R_{\min},\; R_{\text{out}} - \sum_{i=1}^{k} p_i\right)$$

```text
function compute_concentric_radius(r_outer, padding, r_min=0):
    r_inner = max(r_min, r_outer - padding)
    return r_inner
```

## Grounded References & Standards
- Euclidean geometry of concentric circles and parallel offset curves.
- W3C CSS Backgrounds and Borders Module Level 3 (`border-radius` curvature continuity).
- Industrial design and enclosure bezel-to-display corner matching standards.
