# Vector Asset: Organic Whiplash Border Frame

`@references/04-page-and-asset-production/vectors/psychedelic-art-nouveau-frame(frame_inset=24, corner_radius=48, curl_amplitude=18, symmetry=4)`

## Intent & Definition
A mirror-symmetric ornamental border constructed from flowing, $C^1$-continuous whiplash cubic Bézier curves and botanical corner tendrils. Frames editorial covers, poster cards, and decorative plaques with rhythmic organic line weight.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `frame_inset` | `px` | `8`–`64` | `24` | Margin from the outer viewport edge to the frame centerline |
| `corner_radius` | `px` | `16`–`96` | `48` | Base corner arc radius before whiplash curl modulation |
| `curl_amplitude` | `px` | `4`–`40` | `18` | Lateral inflection amplitude of the corner tendril loops |
| `symmetry` | integer | `2` or `4` | `4` | Mirror symmetry axes (`2` = horizontal only, `4` = quadrant) |

## Formula & Procedural Algorithm
Author a single canonical quadrant path $\Gamma_Q$ in $[0, W/2] \times [0, H/2]$ starting at the top-center midpoint $(W/2, d)$ and ending at the left-center midpoint $(d, H/2)$, where $d = \text{frame\_inset}$. The corner inflection uses a cubic Bézier S-curve whose control handles $\mathbf{h}_1, \mathbf{h}_2$ are offset along the diagonal normal by $A = \text{curl\_amplitude}$:
$$\mathbf{p}(t) = (1-t)^3 \mathbf{p}_0 + 3(1-t)^2 t \mathbf{h}_1 + 3(1-t) t^2 \mathbf{h}_2 + t^3 \mathbf{p}_3$$
Quadrant symmetry reflects $\Gamma_Q$ across $x = W/2$ and $y = H/2$ using reflection matrices $M_x = \operatorname{diag}(-1, 1)$ and $M_y = \operatorname{diag}(1, -1)$ to guarantee exact $C^1$ continuity across axes when tangents at midpoints are strictly horizontal/vertical.

```text
function draw_whiplash_frame(W, H, inset, r_corner, curl_amp):
  hw = W * 0.5; hh = H * 0.5
  quadrant_d = build_corner_whiplash_path(hw, hh, inset, r_corner, curl_amp)
  transforms = [
    "scale(1, 1)",
    f"translate({W}, 0) scale(-1, 1)",
    f"translate(0, {H}) scale(1, -1)",
    f"translate({W}, {H}) scale(-1, -1)"
  ]
  for tf in transforms:
    emit_path(quadrant_d, transform=tf, fill="none")
```

## Grounded References & Standards
- **W3C**, *SVG 2 Specification* (`<path>` cubic Bézier `C` / `S` commands, `<use transform="scale(...)">`).
- **Affine Reflection Symmetry**, *Dihedral Group $D_2$ Quadrant Mirroring with $C^1$ Axis Tangency*.
