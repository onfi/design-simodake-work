# Media: Photomontage Hard Cutout Collision

`@references/04-page-and-asset-production/media/photomontage-hard-cutout-collision(layers=4, overlap_ratio=0.35, tilt_deg=12, edge_feather_px=0.5)`

## Intent & Definition
Composites multiple disparate photographic cutouts with razor-sharp alpha edges, deliberate scale disparity, and angular collision onto a unified canvas. Produces dynamic, constructivist editorial compositions without soft drop shadows or feathered blending.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `layers` | integer | $2$–$8$ | `4` | Number of independent cutout subjects in the collage |
| `overlap_ratio` | normalized float | $0.10$–$0.65$ | `0.35` | Minimum bounding-box intersection ratio between adjacent layers |
| `tilt_deg` | degrees | $-45$–$45$ | `12` | Maximum angular rotation magnitude per layer |
| `edge_feather_px` | pixels | $0.0$–$1.5$ | `0.5` | Anti-aliasing edge transition width for hard scissor-cut silhouettes |

## Formula & Procedural Algorithm
Each cutout layer $i$ is positioned via a 2D affine transform $M_i = T(t_{x,i}, t_{y,i})\, R(\theta_i)\, S(s_i)$ with $|\theta_i| \le \text{tilt\_deg}$. Alpha edges are sharpened around $0.5$ over transition width $w = \max(0.01, \text{edge\_feather\_px})$:
$$\alpha'_i(x, y) = \text{clamp}\!\left(\frac{\alpha_i(x, y) - 0.5}{w} + 0.5,\, 0,\, 1\right)$$
Adjacent layers $i, j$ must satisfy a minimum collision overlap ratio:
$$\frac{\text{Area}(B_i \cap B_j)}{\min(\text{Area}(B_i),\, \text{Area}(B_j))} \ge \text{overlap\_ratio}$$

```text
function composite_hard_cutout_collage(layers, canvas_w, canvas_h, min_overlap, feather_px):
  canvas = transparent_buffer(canvas_w, canvas_h)
  for i in 0 .. length(layers) - 1:
    layer = layers[i]
    transformed = apply_affine(layer.rgba, layer.tx, layer.ty, layer.angle_deg, layer.scale)
    for (x, y) in transformed.bounds:
      a_sharp = clamp((transformed.alpha[x][y] - 0.5) / max(0.01, feather_px) + 0.5, 0.0, 1.0)
      canvas[x][y] = porter_duff_over(transformed.rgb, a_sharp, canvas[x][y])
  return canvas
```

## Grounded References & Standards
- **Porter, T. & Duff, T. (1984)**, *Compositing Digital Images*, SIGGRAPH (`source-over` alpha compositing).
- **W3C Compositing and Blending Level 1** (premultiplied alpha-over blending).
