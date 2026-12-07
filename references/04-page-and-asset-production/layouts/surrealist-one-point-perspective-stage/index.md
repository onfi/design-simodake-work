# Layout: Surrealist One-Point Perspective Stage

`@references/04-page-and-asset-production/layouts/surrealist-one-point-perspective-stage(vanish_x_pct=50, horizon_y_pct=38, fov_scale=1.00)`

## Intent & Definition
Deep architectural stage layout converging floor planes, colonnades, or horizon grids toward a single vanishing point $(v_x, v_y)$, placing foreground UI or editorial elements on an illusory $z$-depth plane against an expansive sky or void.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `vanish_x_pct` | percent | $25\text{–}75$ | `50` | Horizontal position of the vanishing point across canvas width |
| `horizon_y_pct` | percent | $28\text{–}55$ | `38` | Vertical elevation of the horizon line from the top edge |
| `fov_scale` | ratio | $0.60\text{–}1.40$ | `1.00` | Focal-length multiplier controlling perspective convergence steepness |

## Formula & Procedural Algorithm
$$x_s = v_x + \frac{f \cdot (x - v_x)}{z}, \quad y_s = v_y + \frac{f \cdot (y - v_y)}{z}, \quad s(z) = \frac{f}{z}, \quad f = \text{fov\_scale} \cdot H$$

```text
function project_perspective_stage(W, H, elements, vanish_x_pct, horizon_y_pct, fov_scale):
  vx = (vanish_x_pct / 100.0) * W
  vy = (horizon_y_pct / 100.0) * H
  f = fov_scale * H
  projected = []
  for el in sort_back_to_front(elements):
    scale = f / el.z
    sx = vx + scale * (el.x - vx)
    sy = vy + scale * (el.y - vy)
    projected.append(stage_node(el, sx, sy, scale))
  return (horizon_y=vy, vanish=(vx, vy), nodes=projected)
```

## Grounded References & Standards
- **One-Point Linear Perspective Projection**, central vanishing-point convergence and foreshortened depth scaling.
- **Architectural Stage & Horizon Stratification**, separating sky/void upper field from receding ground-plane geometry.
