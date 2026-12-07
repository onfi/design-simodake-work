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
On the normalized unit canvas $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH)$), the poster partitions vertically as $\Omega = R_{\text{inv}} \sqcup R_{\text{mid}} \sqcup R_{\text{up}}$:
$$R_{\text{inv}} = [0, 1] \times [0, r_{\text{inv}}], \quad R_{\text{mid}} = [0, 1] \times [r_{\text{inv}}, 1 - r_{\text{up}}], \quad R_{\text{up}} = [0, 1] \times [1 - r_{\text{up}}, 1]$$
with area measures $\mu(R_{\text{inv}}) = r_{\text{inv}}$, $\mu(R_{\text{mid}}) = 1 - r_{\text{inv}} - r_{\text{up}}$, $\mu(R_{\text{up}}) = r_{\text{up}}$, and $\sum \mu(R_i) = 1$. The inverted display zone is rotated around its centroid $\mathbf{c}_{\text{inv}} = (0.5,\; 0.5\, r_{\text{inv}})$ by $\theta_{\text{flip}} = \text{deg\_to\_rad}(\text{flip\_deg})$:
$$R'_{\text{inv}} = \mathbf{R}(\theta_{\text{flip}})(R_{\text{inv}} - \mathbf{c}_{\text{inv}}) + \mathbf{c}_{\text{inv}}$$

```text
function layout_upside_down_poster(W, H, invert_ratio, flip_deg, upright_footer_h):
  R_inv = rect(0.0, 0.0, 1.0, invert_ratio)
  R_mid = rect(0.0, invert_ratio, 1.0, 1.0 - invert_ratio - upright_footer_h)
  R_up  = rect(0.0, 1.0 - upright_footer_h, 1.0, upright_footer_h)
  c_inv = (0.5, 0.5 * invert_ratio)
  R_inv_rot = rotate_around(R_inv, c_inv, deg_to_rad(flip_deg))
  return (scale(R_inv_rot, W, H), scale(R_mid, W, H), scale(R_up, W, H))
```

## Grounded References & Standards
- **Vernacular Street-Poster Inversion**, deliberate orientation-violation cues for visual pattern interruption.
- **2D Affine Rotation Around Local Centroid**, preserving bounding-frame alignment under $180^\circ$ inversion.
