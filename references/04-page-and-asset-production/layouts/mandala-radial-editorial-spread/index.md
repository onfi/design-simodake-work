# Layout: Mandala Radial Editorial Spread

`@references/04-page-and-asset-production/layouts/mandala-radial-editorial-spread(ring_count=3, radial_sectors=8, core_radius_pct=18)`

## Intent & Definition
Concentric polar-coordinate layout radiating from a central focal emblem through nested rings of headlines, callouts, and illustrations, enforcing rotational symmetry and centripetal visual gravity.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `ring_count` | integer | $2\text{–}5$ | `3` | Number of concentric editorial rings surrounding the central core |
| `radial_sectors` | integer | $4\text{–}16$ | `8` | Angular subdivisions per ring for radial callouts and dividers |
| `core_radius_pct` | percent | $12\text{–}28$ | `18` | Radius of the central focal emblem as a percentage of $\min(W, H)$ |

## Formula & Procedural Algorithm
$$r_k = R_0 + k \cdot \Delta r, \quad \phi_j = \frac{2\pi j}{N_{\text{sectors}}}, \quad (x_{k,j}, y_{k,j}) = (c_x + r_k \cos\phi_j,\; c_y + r_k \sin\phi_j)$$

```text
function layout_mandala_spread(W, H, ring_count, radial_sectors, core_radius_pct):
  cx, cy = 0.5 * W, 0.5 * H
  R_max = 0.46 * min(W, H)
  R_0 = (core_radius_pct / 100.0) * min(W, H)
  dr = (R_max - R_0) / ring_count
  nodes = [circle(cx, cy, R_0)]
  for k in range(1, ring_count + 1):
    r_k = R_0 + k * dr
    for j in range(radial_sectors):
      phi = (2.0 * PI * j) / radial_sectors
      nodes.append(polar_slot(cx + r_k * cos(phi), cy + r_k * sin(phi), angle=phi))
  return nodes
```

## Grounded References & Standards
- **Concentric Polar Grid Geometry**, centripetal focal hierarchy and rotational symmetry across editorial spreads.
- **Polar-to-Cartesian Coordinate Mapping**, uniform angular sectoring around a central anchor.
