# Vector Deep-Dive: Bézier Math & Optical Icon Keylines

`@references/04-page-and-asset-production/vectors/bezier-and-icon-keylines(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function circle_bezier_quadrant(cx, cy, r):
  k = 0.55228475 * r
  return cubic_bezier((cx, cy - r), (cx + k, cy - r), (cx + r, cy - k), (cx + r, cy))
```

## Grounded References & Standards
- **Spencer Mortensen**, *Approximate a circle with cubic Bézier curves* ($\kappa = 0.55228475$).
- **Optical Iconography Keyline Standards**.
