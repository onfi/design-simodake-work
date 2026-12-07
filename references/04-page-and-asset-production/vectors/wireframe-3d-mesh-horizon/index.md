# Vector Asset: Wireframe 3D Mesh Horizon

`@references/04-page-and-asset-production/vectors/wireframe-3d-mesh-horizon(fov=320, horizon_y=0.38, grid_cols=24, grid_rows=18)`

## Intent & Definition
A perspective-projected 3D wireframe terrain or ground plane receding toward a crisp horizontal vanishing line. Evokes spatial depth, digital topography, and retro-futuristic technical vistas in hero banners and data stage backdrops.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fov` | `px` | `160`–`640` | `320` | Focal length scalar controlling perspective convergence |
| `horizon_y` | normalized | `0.15`–`0.65` | `0.38` | Normalized vertical position of the vanishing horizon |
| `grid_cols` | integer | `8`–`48` | `24` | Number of longitudinal perspective lines |
| `grid_rows` | integer | `6`–`36` | `18` | Number of latitudinal depth slices |

## Formula & Procedural Algorithm
Let the camera sit at $(0, H_c, 0)$ looking along $+Z$. A 3D grid vertex $(X_i, Y_{i,j}, Z_j)$ with terrain displacement $Y_{i,j} = h(X_i, Z_j)$ projects onto 2D screen space $(x_s, y_s)$ via pinhole perspective:
$$x_s = \frac{W}{2} + \frac{f \cdot X_i}{Z_j}, \quad y_s = y_h W_{\text{rel}} + \frac{f \cdot (H_c - Y_{i,j})}{Z_j}$$
where $f = \text{fov}$ and $y_h = \text{horizon\_y} \cdot H$. Depth slices $Z_j$ are spaced non-linearly (e.g., $Z_j = Z_{\min} \cdot (Z_{\max}/Z_{\min})^{j / N_r}$) so screen-space row intervals compress naturally toward the horizon.

```text
function draw_wireframe_horizon(W, H, fov, horizon_y, cols, rows):
  yh = horizon_y * H
  z_min = 1.0; z_max = 18.0; cam_h = 2.4
  grid = []
  for j in range(rows + 1):
    t = j / rows
    z = z_min * pow(z_max / z_min, t)
    row_pts = []
    for i in range(cols + 1):
      x_world = (i - cols * 0.5) * 1.2
      y_world = 0.35 * sin(x_world * 0.8) * cos(z * 0.5)
      xs = W * 0.5 + (fov * x_world) / z
      ys = yh + (fov * (cam_h - y_world)) / z
      row_pts.append((xs, ys))
    grid.append(row_pts)
  emit_polylines_rows_and_cols(grid)
```

## Grounded References & Standards
- **Pinhole Camera Model**, *3D Perspective Projection Matrix ($z$-divide)*.
- **W3C**, *SVG 2 Specification* (`<polyline>`, `vector-effect="non-scaling-stroke"`).
