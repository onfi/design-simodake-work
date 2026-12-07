# Spacing & Grid: Polar & Radial Orbit Layout

`@references/03-detailed-style-definition/spacing-and-grid-systems/polar-radial-orbit-layout(node_count=5, radius_ratio=0.36)`

## Intent & Definition
- Arranges key elements around a central focal anchor using polar coordinates $(r, \theta)$ rather than rectangular rows/columns—ideal for mandala editorials, futurist/kinetic posters, and spatial showcases.
- Automatically collapses to a clean vertical stack on narrow mobile viewports ($W < 720\text{ px}$).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `node_count` | integer | $3$–$8$ | `5` | Number of satellite nodes around central anchor |
| `radius_ratio` | ratio | $0.25$–$0.44$ | `0.36` | Orbit radius as fraction of $\min(W, H)$ |

## Formula & Procedural Algorithm
Satellite node $k \in \{0, \dots, N-1\}$ sits at Cartesian offset from center $(c_x, c_y)$:
$$x_k = c_x + R \cos\left(\theta_0 + \frac{2\pi k}{N}\right), \quad y_k = c_y + R \sin\left(\theta_0 + \frac{2\pi k}{N}\right)$$

```text
function place_polar_orbit(W, H, nodes, radius_ratio = 0.36):
  if W < 720: return stack_vertically(nodes)
  R = min(W, H) * radius_ratio
  return [(W*0.5 + R*cos(2*PI*k/len(nodes)), H*0.5 + R*sin(2*PI*k/len(nodes))) for k in range(len(nodes))]
```

## Grounded References & Standards
- **Rudolf Arnheim (1982)**, *The Power of the Center* (centric vs. eccentric spatial composition).
- **W3C**, *CSS Transforms & Trigonometric Functions (`cos()`, `sin()`)*.
