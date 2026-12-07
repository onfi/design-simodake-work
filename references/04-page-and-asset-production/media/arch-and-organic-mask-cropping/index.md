# Media: Arch and Organic Mask Cropping

`@references/04-page-and-asset-production/media/arch-and-organic-mask-cropping(mask_shape="arch", corner_radius_pct=50, aspect_ratio=0.75, stroke_px=0)`

## Intent & Definition
Clips rectangular photography into architectural arches, pills, or organic closed-curve silhouettes to soften rigid grid geometry and evoke classical or editorial print motifs. Uses normalized vector masks so curves remain razor-sharp at any display density.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `mask_shape` | enum | `"arch"`, `"pill"`, `"squircle"`, `"organic-blob"` | `"arch"` | Geometric or organic silhouette family |
| `corner_radius_pct` | percentage | $0$–$50$ | `50` | Top-arch or pill curvature percentage |
| `aspect_ratio` | float ($w/h$) | $0.5$–$1.5$ | `0.75` | Container proportion ($3:4 = 0.75$ classic portrait arch) |
| `stroke_px` | pixels | $0$–$4$ | `0` | Optional hairline border tracing the mask contour |

## Formula & Procedural Algorithm
For a classic Roman arch of width $W$ and height $H$ ($H \ge W/2$), the semicircular crown has radius $R = W / 2$ centered at $(W/2,\, R)$, transitioning tangentially into vertical sides down to $y = H$:
$$\text{arch}(x, y) = \begin{cases} (x - R)^2 + (y - R)^2 \le R^2 & \text{if } y < R \\ 0 \le x \le W \;\land\; R \le y \le H & \text{if } y \ge R \end{cases}$$

```text
function build_arch_clip_path(W, H):
  R = W / 2.0
  // Normalized SVG-style path commands for resolution-independent clipping
  path = "M 0," + str(H) + " L 0," + str(R)
  path += " A " + str(R) + "," + str(R) + " 0 0 1 " + str(W) + "," + str(R)
  path += " L " + str(W) + "," + str(H) + " Z"
  return path
```

## Grounded References & Standards
- **W3C CSS Masking Module Level 1** (`clip-path: path(...)` and `mask-image`).
- **W3C SVG 2 Specification** (elliptical arc curve commands `A rx,ry`).
