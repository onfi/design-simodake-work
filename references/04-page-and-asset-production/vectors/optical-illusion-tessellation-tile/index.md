# Vector Asset: Optical Illusion Tessellation Tile

`@references/04-page-and-asset-production/vectors/optical-illusion-tessellation-tile(tile_size=64, sub_divisions=4, warp_strength=0.25, contrast_invert=1)`

## Intent & Definition
A high-contrast periodic tessellation with smooth sinusoidal or radial vertex warping that induces perceptual depth, bulge, or ripple illusions. Used for kinetic backgrounds, optical art covers, and geometric surface textures.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `tile_size` | `px` | `32`–`160` | `64` | Fundamental repeat period of the tessellated tile |
| `sub_divisions` | integer | `2`–`12` | `4` | Grid subdivisions per tile axis |
| `warp_strength` | ratio | `0.0`–`0.45` | `0.25` | Normalized displacement amplitude of interior lattice vertices |
| `contrast_invert` | boolean | `0` or `1` | `1` | Alternates foreground/background parity across cells (`1` = enabled) |

## Formula & Procedural Algorithm
Let $(u, v) \in [0, 1]^2$ be normalized lattice coordinates at grid indices $(i, j)$ with $u = i / N, v = j / N$. Apply a boundary-preserving sinusoidal displacement field so tile edges remain strictly invariant for seamless repetition:
$$\Delta u = w \cdot \sin(2\pi v) \sin(\pi u), \quad \Delta v = w \cdot \sin(2\pi u) \sin(\pi v)$$
where $w = \text{warp\_strength} / N$. Each deformed quad $(i, j)$ receives fill parity $p_{i,j} = (i + j) \bmod 2$ when `contrast_invert=1`.

```text
function generate_optical_tessellation(S, N, warp, invert):
  w = warp / N
  pts = []
  for i in range(N + 1):
    row = []
    u = i / N
    for j in range(N + 1):
      v = j / N
      du = w * sin(2 * PI * v) * sin(PI * u)
      dv = w * sin(2 * PI * u) * sin(PI * v)
      row.append(((u + du) * S, (v + dv) * S))
    pts.append(row)

  for i in range(N):
    for j in range(N):
      parity = (i + j) % 2 if invert else 0
      draw_quad(pts[i][j], pts[i+1][j], pts[i+1][j+1], pts[i][j+1], fill_index=parity)
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`<pattern>`, `<path>`, `fill-rule="evenodd"`).
- **2D Wallpaper Symmetry**, *Periodic Lattice Homeomorphism with Boundary-Fixed Warping*.
