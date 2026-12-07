# Spacing & Grid: Fibonacci Spiral Partition

`@references/03-detailed-style-definition/spacing-and-grid-systems/fibonacci-spiral-partition(steps=5, orientation=clockwise)`

## Intent & Definition
- Recursively partitions the viewport into golden/Fibonacci squares ($1, 1, 2, 3, 5, 8$), placing the primary focal headline in the largest square, interactive CTA in the second-largest, and secondary steps spiraling inward into the smaller squares.
- Eliminates flat horizontal "card rows" in favor of a natural logarithmic visual sweep.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `steps` | integer | $4$–$7$ | `5` | Number of recursive golden-ratio subdivisions |
| `orientation` | enum | `clockwise`, `counter_clockwise` | `clockwise` | Spiral inward winding direction |

## Formula & Procedural Algorithm
Each subdivision $k$ cuts a square of side $s_k = \min(w_k, h_k)$ from the remaining $\phi$-rectangle, leaving $(w_{k+1}, h_{k+1})$:
$$s_k = \frac{W}{\phi^k}, \quad \phi = \frac{1 + \sqrt{5}}{2} \approx 1.6180339$$

```text
function partition_fibonacci_spiral(W, H, steps = 5):
  regions = []
  x, y, w, h = 0, 0, W, H
  for k in 0..(steps - 1):
    s = min(w, h)
    regions.append({ x, y, w: s, h: s })
    if w >= h: x += s; w -= s
    else:      y += s; h -= s
  return regions
```

## Grounded References & Standards
- **Matila Ghyka**, *The Geometry of Art and Life* (Golden Ratio & logarithmic spiral).
- **W3C**, *CSS Grid Layout Level 2* (fractional `fr` track ratios `8fr 5fr 3fr`).
