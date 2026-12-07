# Illustration: Painterly Metaphor & Symbolic Poster

`@references/04-page-and-asset-production/illustrations/painterly-metaphor-symbolic-poster(scale_factor=1.0, contrast_floor=75, brush_roughness=0.55, metaphor_density=2)`

## Intent & Definition
Conceptual poster illustration uniting expressive painterly brushwork, disciplined allegorical color harmonies, and visual metaphor—such as double-meaning silhouettes, negative-space reversals, and symbolic scale inversions—to distill complex editorial themes into a single focal emblem.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5\text{–}2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45\text{–}105$ | `75` | Minimum luminance contrast floor |
| `brush_roughness` | normalized | $0.2\text{–}0.9$ | `0.55` | Bristle texture and edge-breakup intensity |
| `metaphor_density` | count | $1\text{–}3$ | `2` | Maximum distinct symbolic motifs fused into the focal form |

## Formula & Procedural Algorithm
Painterly dabs orient along the local contour tangent $\mathbf{t}(x,y) = (-\partial_y L, \partial_x L)$ of the underlying tonal mass $L(x,y)$. Negative-space metaphorical fusion enforces a shared boundary $\Gamma = \partial \Omega_A \cap \partial \Omega_B$ where foreground figure $A$ and background symbol $B$ maintain $|L^c(A, B)| \ge \text{contrast\_floor}$.

```text
function render_symbolic_poster(primary_motif, secondary_motif, palette, brush_roughness):
  shared_contour = fuse_figure_ground_boundary(primary_motif, secondary_motif)
  tonal_map = compute_poster_value_masses(shared_contour, levels = 4)
  for region in tonal_map.regions:
    tangent_field = compute_contour_tangents(region)
    deposit_textured_brush_dabs(region, tangent_field, roughness = brush_roughness)
  verify_apca_contrast(foreground = primary_motif, background = secondary_motif)
```

## Grounded References & Standards
- **WCAG 2.2 / APCA**, *Accessible Perceptual Contrast Algorithm* (ensuring legible figure-ground separation in dual-meaning silhouettes).
- **W3C**, *Filter Effects Module Level 1* (displacement-mapped pigment edges and canvas grain).
