# Layout: Diagonal Poster Agitation

`@references/04-page-and-asset-production/layouts/diagonal-poster-agitation-layout(axis_deg=28, beam_ratio=0.22, wedge_contrast=0.85)`

## Intent & Definition
High-energy diagonal composition rotating primary typographic beams, photographic wedges, and rule bars along an acute oblique axis to generate kinetic tension and directional eye-sweep across the canvas.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `axis_deg` | degrees | $15\text{–}45$ | `28` | Primary oblique rotation angle relative to the horizontal baseline |
| `beam_ratio` | ratio | $0.12\text{–}0.35$ | `0.22` | Structural typographic beam thickness as a fraction of canvas height |
| `wedge_contrast` | ratio | $0.60\text{–}0.95$ | `0.85` | Luminance separation between intersecting diagonal planes and background |

## Formula & Procedural Algorithm
On the normalized canvas $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$ and oblique angle $\theta = \text{axis\_deg} \cdot \frac{\pi}{180}$, let $b = \text{beam\_ratio}$ and $L = \cos\theta + \tfrac{H}{W}\sin\theta$. Defining the centered beam $R_0 = [-\tfrac{L}{2}, \tfrac{L}{2}] \times [-\tfrac{b}{2}, \tfrac{b}{2}]$, the primary beam and counter-wedge are rigid/similarity transforms clipped to $\Omega$:
$$R'_{\text{beam}} = \bigl(\mathbf{R}(-\theta) R_0 + \mathbf{c}_1\bigr) \cap \Omega, \quad R'_{\text{wedge}} = \bigl(\lambda \mathbf{R}(\theta) R_0 + \mathbf{c}_2\bigr) \cap \Omega$$
where $\mathbf{c}_1 = (0.50, 0.45)$, $\mathbf{c}_2 = (0.65, 0.72)$, $\lambda = 0.60$, and $\mu(R'_{\text{beam}}) \le L b$.

By `@references/00-aesthetics/geometry-typography-coupling`, typography $\mathcal{T}$ is unboxed ($\operatorname{fill}=\emptyset, \operatorname{border}=\emptyset$) and mixes **directional coupling** along the local thrust of $R'_{\text{beam}}$, $R'_{\text{wedge}}$, and any clipped **monochrome photomontage** $\mathcal{P}$ with **orthogonal ($0^\circ / 90^\circ$) anchors** for body copy, interactive controls, and corner metadata—avoiding a uniform, unnatural tilt across every element.

```text
function layout_diagonal_agitation(W, H, axis_deg, beam_ratio):
  theta = deg_to_rad(axis_deg)
  b = beam_ratio
  L = cos(theta) + (H / W) * sin(theta)
  R0 = omega_rect(-L / 2, L / 2, -b / 2, b / 2)
  R_beam = intersect(rigid_transform(R0, theta=-theta, t=(0.50, 0.45)), Omega)
  R_wedge = intersect(similarity_transform(R0, scale=0.60, theta=theta, t=(0.65, 0.72)), Omega)
  return (R_beam, R_wedge)
```

## Grounded References & Standards
- **Dynamic Symmetry & Oblique Grid Geometry**, acute-angle visual tension and directional scan-path vectors.
- **WCAG 2.2 (SC 1.4.3 / 1.4.11)**, minimum contrast thresholds for overlapping rotated typographic beams and graphic wedges.
