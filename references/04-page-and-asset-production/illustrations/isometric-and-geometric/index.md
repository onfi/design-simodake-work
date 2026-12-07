# Illustration Deep-Dive: 30° Isometric & Geometric Flat

`@references/04-page-and-asset-production/illustrations/isometric-and-geometric(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function project_iso(X, Y, Z):
  cos30 = 0.8660254; sin30 = 0.5
  return ((X - Y) * cos30, (X + Y) * sin30 - Z)
```

## Grounded References & Standards
- **ISO 5456-3**, *Technical drawings — Axonometric representations* ($30^\circ$ isometric).
- **Johannes Itten / Bauhaus**, geometric primitive & color-blocking synthesis.
