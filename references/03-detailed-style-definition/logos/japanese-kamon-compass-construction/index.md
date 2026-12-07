# Logo: Japanese Kamon Compass Construction

`@references/03-detailed-style-definition/logos/japanese-kamon-compass-construction(division_n=6, ring_ratio=0.82)`

## Intent & Definition
- Traditional Japanese family-crest (*Kamon*) geometric construction using pure ruler-and-compass circular arcs, tangent intersections, and $n$-fold radial symmetry.
- Produces timeless, high-contrast marks with natural rotational balance and effortless monochrome scalability.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `division_n` | integer | $3, 4, 5, 6, 8, 12$ | `6` | Radial angular division count ($360^\circ / n$) |
| `ring_ratio` | ratio | $0.70$–$0.90$ | `0.82` | Inner motif radius relative to outer enclosing circle |

## Formula & Procedural Algorithm
Radial construction nodes sit at polar coordinates $(r_k, \theta_m)$:
$$\theta_m = \frac{2\pi m}{n}, \quad m \in \{0, 1, \dots, n-1\}, \quad r_{\text{motif}} = \rho_{\text{ring}} \cdot R_{\text{outer}}$$

```text
function construct_kamon(n = 6, R = 100, ring_ratio = 0.82):
  circles = [circle(0, 0, R), circle(0, 0, R * ring_ratio)]
  for m in 0..(n - 1):
    theta = 2 * PI * m / n
    circles.append(circle(R * 0.5 * cos(theta), R * 0.5 * sin(theta), R * 0.5))
  return boolean_extract_kamon_petals(circles)
```

## Grounded References & Standards
- **Matila Ghyka**, *The Geometry of Art and Life*.
- **Japanese Traditional Crest Geometry** (*Wari-dashi* compass division methods).
