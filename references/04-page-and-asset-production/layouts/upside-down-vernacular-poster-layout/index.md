# Layout: Upside-Down Vernacular Poster

`@references/04-page-and-asset-production/layouts/upside-down-vernacular-poster-layout(invert_ratio=0.45, flip_deg=180, upright_footer_h=0.18)`

## Intent & Definition
Subversive street-poster composition that inverts primary display blocks by $180^\circ$ or flips header-footer hierarchy to arrest passerby attention, forcing active cognitive re-orientation while keeping secondary metadata upright for legibility.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `invert_ratio` | ratio | $0.25\text{–}0.65$ | `0.45` | Fraction of canvas height assigned to the inverted display zone |
| `flip_deg` | degrees | $170\text{–}190$ | `180` | Rotation angle applied to the inverted primary typographic block |
| `upright_footer_h` | ratio | $0.12\text{–}0.28$ | `0.18` | Height ratio of the upright metadata anchor band |

## Formula & Procedural Algorithm
$$H_{\text{inv}} = r_{\text{inv}} \cdot H, \quad H_{\text{up}} = r_{\text{up}} \cdot H, \quad \mathbf{p}' = R(\theta_{\text{flip}})(\mathbf{p} - \mathbf{c}_{\text{inv}}) + \mathbf{c}_{\text{inv}}$$

```text
function layout_upside_down_poster(W, H, invert_ratio, flip_deg, upright_footer_h):
  inv_h = invert_ratio * H
  up_h = upright_footer_h * H
  inverted_zone = rotated_rect(x=0, y=0, w=W, h=inv_h, angle=deg_to_rad(flip_deg))
  mid_field = rect(x=0, y=inv_h, w=W, h=H - inv_h - up_h)
  upright_footer = rect(x=0, y=H - up_h, w=W, h=up_h)
  return (inverted_zone, mid_field, upright_footer)
```

## Grounded References & Standards
- **Vernacular Street-Poster Inversion**, deliberate orientation-violation cues for visual pattern interruption.
- **2D Affine Rotation Around Local Centroid**, preserving bounding-frame alignment under $180^\circ$ inversion.
