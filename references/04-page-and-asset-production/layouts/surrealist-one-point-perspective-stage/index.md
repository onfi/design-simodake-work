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
On the normalized unit canvas $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH)$), let the vanishing point be $\mathbf{v} = (v_u, v_v) = (\text{vanish\_x\_pct} / 100,\; \text{horizon\_y\_pct} / 100) \in \Omega$ with normalized focal scale $f_v = \text{fov\_scale}$. The horizon partitions $\Omega = R_{\text{sky}} \sqcup R_{\text{ground}}$:
$$R_{\text{sky}} = [0, 1] \times [0, v_v], \quad R_{\text{ground}} = [0, 1] \times [v_v, 1], \quad \mu(R_{\text{sky}}) = v_v, \quad \mu(R_{\text{ground}}) = 1 - v_v$$
An element at depth $z > 0$ with normalized anchor $\mathbf{p} \in \Omega$ projects by central similarity $\lambda(z) = f_v / z$:
$$\mathbf{p}_s = \mathbf{v} + \lambda(z)(\mathbf{p} - \mathbf{v}), \quad P_{\text{tile}} = \operatorname{conv}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4\} \subset R_{\text{ground}}$$

```text
function project_perspective_stage(W, H, elements, vanish_x_pct, horizon_y_pct, fov_scale):
  v = (vanish_x_pct / 100.0, horizon_y_pct / 100.0)
  R_sky    = rect(0.0, 0.0, 1.0, v[1])
  R_ground = rect(0.0, v[1], 1.0, 1.0 - v[1])
  projected = []
  for el in sort_back_to_front(elements):
    lam = fov_scale / el.z
    p_s = (v[0] + lam * (el.u - v[0]), v[1] + lam * (el.v - v[1]))
    projected.append(stage_node(el, p_s, px=(p_s[0] * W, p_s[1] * H), scale=lam))
  return (R_sky, R_ground, v, projected)
```

## Grounded References & Standards
- **One-Point Linear Perspective Projection**, central vanishing-point convergence and foreshortened depth scaling.
- **Architectural Stage & Horizon Stratification**, separating sky/void upper field from receding ground-plane geometry.
