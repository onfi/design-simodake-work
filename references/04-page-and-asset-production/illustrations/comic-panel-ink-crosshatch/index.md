# Illustration: Comic-Panel Ink & Crosshatch

`@references/04-page-and-asset-production/illustrations/comic-panel-ink-crosshatch(scale_factor=1.0, contrast_floor=80, nib_taper=0.7, hatch_angle_deg=45)`

## Intent & Definition
Sequential-narrative ink rendering featuring dynamic variable-width nib contours, spotted black shadow planes, directional action speed lines, and structured pen crosshatching. Suited for narrative product storytelling, explainer sequences, dramatic feature callouts, and editorial strips.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5\text{–}2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $50\text{–}105$ | `80` | Minimum luminance contrast floor |
| `nib_taper` | normalized | $0.2\text{–}1.0$ | `0.7` | Pressure-to-width dynamic range of nib strokes |
| `hatch_angle_deg` | degrees | $15\text{–}75$ | `45` | Primary pen-hatching orientation angle |

## Formula & Procedural Algorithm
Nib stroke width responds non-linearly to virtual pen pressure $p \in [0, 1]$:
$$w(p) = w_{\min} + (w_{\max} - w_{\min}) \cdot p^{\gamma}, \qquad \gamma = 1.4$$
where $w_{\max} - w_{\min}$ scales with `nib_taper`. Action speed lines radiate from focal vanishing point $\mathbf{f}_0$ along unit rays $\hat{\mathbf{u}}(\theta) = (\cos\theta, \sin\theta)$ with tapered inner tips.

```text
function render_comic_panel(scene_paths, focal_point, nib_taper, hatch_angle_deg):
  draw_panel_border(width = 3.0)
  for path in scene_paths:
    for pt in path.samples:
      w = lerp(0.5, 0.5 + 3.5 * nib_taper, pow(pt.pressure, 1.4))
      extrude_nib_ribbon(pt, width = w)
  apply_spotted_blacks(scene_paths, threshold = 0.22)
  apply_crosshatch_zone(scene_paths, angle = hatch_angle_deg, secondary_offset = 60)
  draw_radial_speed_lines(center = focal_point, inner_radius = 0.25, outer_radius = 1.0)
```

## Grounded References & Standards
- **W3C**, *SVG 2* (`<clipPath>` panel framing and variable-width polygon stroke ribbons).
- **William M. Ivins Jr. (1953)**, *Prints and Visual Communication* (directional hatching syntax for volume and motion).
