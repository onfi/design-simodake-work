# Media: Cutout Subject Transparent Overlap

`@references/04-page-and-asset-production/media/cutout-subject-transparent-overlap(overlap_px=48, edge_feather_px=1.5, shadow_elevation=2, z_layer=10)`

## Intent & Definition
Breaks rigid rectangular card and section boundaries by placing an alpha-channeled subject cutout (person, object, or botanical) so it overlaps adjacent typography, frames, or background bands. Creates editorial depth while maintaining clean, halo-free alpha edges.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `overlap_px` | pixels | $16$–$120$ | `48` | Vertical or horizontal protrusion past the parent container edge |
| `edge_feather_px` | pixels | $0.5$–$3.0$ | `1.5` | Alpha matte anti-aliasing feather to prevent fringe halos |
| `shadow_elevation` | integer | $0$–$4$ | `2` | Contour-following drop-shadow tier (0 = flat, 4 = deep) |
| `z_layer` | integer | $1$–$50$ | `10` | Stacking index relative to neighboring text and containers |

## Formula & Procedural Algorithm
Premultiplied alpha compositing of foreground cutout $(C_f, \alpha_f)$ over background $C_b$:
$$C_{\text{out}} = C_f \cdot \alpha_f + C_b \cdot (1 - \alpha_f)$$
To prevent text occlusion collisions, safe horizontal text inset $I_{\text{safe}}$ is computed from cutout bounding-box overlap $W_{\text{overlap}}$ and gutter $G$:
$$I_{\text{safe}} = \max(0,\, W_{\text{overlap}} + G)$$

```text
function place_cutout_overlap(container_rect, cutout_w, cutout_h, overlap_px, text_gutter_px):
  cutout_x = container_rect.right - cutout_w * 0.65
  cutout_y = container_rect.top - overlap_px
  overlap_w = max(0, container_rect.right - cutout_x)
  safe_text_right_pad = overlap_w + text_gutter_px
  return (cutout_x, cutout_y, safe_text_right_pad)
```

## Grounded References & Standards
- **Porter, T. & Duff, T. (1984)**, *Compositing Digital Images*, ACM SIGGRAPH (premultiplied alpha over-operator).
- **W3C CSS Filter Effects Module Level 1** (`drop-shadow()` contour-aware alpha filtering).
