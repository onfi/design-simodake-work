# Spacing & Grid: Plane Geometry Dynamic Symmetry

`@references/03-detailed-style-definition/spacing-and-grid-systems/plane-geometry-dynamic-symmetry(aspect_ratio=1.414, armature_mode=reciprocal)`

## Intent & Definition
- Replaces conventional rectangular column rows with **Dynamic Symmetry Armature** (*Hambidge*): main canvas diagonals combined with perpendicular reciprocals from the corners, placing headlines, wedges, and CTAs directly at geometric intersection nodes (*eyes* of the rectangle).
- Ideal for avant-garde posters, editorial covers, and non-boxy hero compositions.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `aspect_ratio` | ratio | $1.25$–$1.78$ | `1.414` | Root rectangle ratio ($\sqrt{2}$, $\phi$, $\sqrt{3}$) |
| `armature_mode` | enum | `reciprocal`, `baroque`, `sinister` | `reciprocal` | Diagonal + perpendicular reciprocal construction |

## Formula & Procedural Algorithm
Given canvas $(W, H)$ with main diagonal angle $\theta = \arctan(H/W)$, the perpendicular reciprocal from corner $(0, H)$ meets the main diagonal at $(x_p, y_p)$:
$$x_p = \frac{W H^2}{W^2 + H^2}, \quad y_p = H - \frac{W^2 H}{W^2 + H^2}$$

```text
function compute_dynamic_armature_nodes(W, H):
  denom = W*W + H*H
  eye_tl = (W*H*H / denom, W*W*H / denom)
  eye_br = (W - eye_tl[0], H - eye_tl[1])
  center = (W * 0.5, H * 0.5)
  return { eye_tl, eye_br, center, diag_deg: rad_to_deg(atan2(H, W)) }
```

## Grounded References & Standards
- **Jay Hambidge (1920)**, *Dynamic Symmetry: The Greek Vase*.
- **Josef Müller-Brockmann**, *Grid Systems in Graphic Design* (diagonal & proportional construction).
