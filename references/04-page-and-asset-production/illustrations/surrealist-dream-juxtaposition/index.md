# Illustration: Surrealist Dream Juxtaposition

`@references/04-page-and-asset-production/illustrations/surrealist-dream-juxtaposition(scale_factor=1.0, contrast_floor=75, scale_disparity=3.0, horizon_ratio=0.38)`

## Intent & Definition
Uncanny, dreamlike compositions that unite disparate everyday objects through impossible scale shifts, suspended gravity, and seamless atmospheric horizons while preserving crisp, physically believable lighting and cast shadows. Suited for thought-leadership editorials, speculative concepts, and imaginative hero banners.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5\text{–}2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45\text{–}105$ | `75` | Minimum luminance contrast floor |
| `scale_disparity` | ratio | $1.5\text{–}6.0$ | `3.0` | Relative magnification between anomalous and canonical subjects |
| `horizon_ratio` | normalized | $0.20\text{–}0.60$ | `0.38` | Vertical placement of the horizon line from canvas bottom |

## Formula & Procedural Algorithm
An anomalous subject is scaled by $R_s = \text{scale\_disparity}$ relative to its canonical size, yet anchored into the shared scene via a unified directional shadow projection onto the ground plane $y = y_0$:
$$\mathbf{p}_{\text{shadow}} = \mathbf{p} - \frac{p_y - y_0}{L_y}\,\mathbf{L}$$
where $\mathbf{L} = (L_x, L_y, L_z)$ is the global light vector ($L_y < 0$).

```text
function compose_surreal_scene(environment, subjects, light_dir, scale_disparity, horizon_ratio):
  render_atmospheric_sky_and_ground(environment, horizon_y = horizon_ratio * height)
  for subj in subjects:
    s = scale_disparity if subj.is_anomalous else 1.0
    placed = place_in_perspective(subj, scale = s, elevation = subj.float_height)
    cast_shadow = project_planar_shadow(placed, light_dir, ground_y = horizon_ratio * height)
    composite_soft_shadow(cast_shadow, blur = 0.08 * placed.float_height)
    render_with_shared_lighting(placed, light_dir)
```

## Grounded References & Standards
- **ISO 5456-2**, *Technical drawings — Orthographic and perspective projections* (consistent horizon and vanishing-point grounding).
- **CIE / W3C CSS Color 4**, atmospheric perspective desaturation along depth gradients.
