# Layout Deep-Dive: Expressive, Spatial & Layered

`@references/04-page-and-asset-production/layouts/expressive-spatial-layered(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function place_broken_overlap(base_x, base_y, col_w, fg_el, offset_ratio = 0.35):
  dx = offset_ratio * col_w
  place(fg_el, x = base_x + dx, y = base_y - 32, z_index = 2)
  assert occlusion_area(fg_el) <= 0.15 * fg_el.area
```

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design* (asymmetric balance).
- **ISO 216**, full-bleed trim & safe-zone geometry.
