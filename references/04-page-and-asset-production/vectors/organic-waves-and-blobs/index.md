# Vector Deep-Dive: Organic Waves, Blobs & Rings

`@references/04-page-and-asset-production/vectors/organic-waves-and-blobs(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function generate_blob_points(cx, cy, R0, amps, phases, N = 12):
  pts = []
  for i in range(N):
    theta = (2 * pi * i) / N
    r = R0 + sum(amps[m] * cos((m + 1) * theta + phases[m]) for m in range(len(amps)))
    pts.append((round(cx + r * cos(theta), 2), round(cy + r * sin(theta), 2)))
  return pts
```

## Grounded References & Standards
- **Urs Ramer (1972)** & **David Douglas & Thomas Peucker (1973)**, *Polyline simplification*.
- **W3C**, *SVG 2* (`pathLength`, `viewBox`).
