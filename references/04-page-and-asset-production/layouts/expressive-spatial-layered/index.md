# Layout Deep-Dive: Expressive, Spatial & Layered

`@references/04-page-and-asset-production/layouts/expressive-spatial-layered(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition
Multi-plane spatial composition using broken-grid overlaps, proportional geometric scaling, and bounded occlusion thresholds to establish depth hierarchy.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
On the normalized canvas $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$, let $R_{\text{bg}} = [x_0, x_0 + w_0] \times [y_0, y_0 + h_0] \subset \Omega$ be the base plane and $R_{\text{fg}, 0} \subset \Omega$ be the foreground element with centroid $\mathbf{c}$. Applying scaling $\lambda = \text{scale\_factor}$ and translation $\mathbf{t} = (\text{offset\_ratio} \cdot w_c,\, -32/H)$ yields:
$$R'_{\text{fg}} = \bigl(\lambda (R_{\text{fg}, 0} - \mathbf{c}) + \mathbf{c} + \mathbf{t}\bigr) \cap \Omega, \quad \frac{\mu(R'_{\text{fg}} \cap R_{\text{bg}})}{\mu(R'_{\text{fg}})} \le 0.15$$

```text
function place_broken_overlap(W, H, R_bg, R_fg0, col_w, scale_factor, offset_ratio = 0.35):
  t = (offset_ratio * (col_w / W), -32 / H)
  R_fg = intersect(similarity_transform(R_fg0, scale=scale_factor, theta=0, t=t), Omega)
  assert area(intersect(R_fg, R_bg)) / area(R_fg) <= 0.15
  return (R_bg, R_fg)
```

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design* (asymmetric balance).
- **ISO 216**, full-bleed trim & safe-zone geometry.
