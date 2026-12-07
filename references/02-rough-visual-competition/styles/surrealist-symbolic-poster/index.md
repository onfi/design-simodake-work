# Style Deep-Dive: Surrealist Symbolic Poster

`@references/02-rough-visual-competition/styles/surrealist-symbolic-poster(contrast_floor=70, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.30, Radius: 4px, Border: 1px solid, Shadow: 0px, Chroma: 0.16, TypeRatio: 1.414, Media: 0.60, Motion: 0.35)`
- Dreamlike spatial paradoxes, impossible horizon lines, floating architectural silhouettes, and uncanny scale juxtapositions framed by restrained, enigmatic display typography.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/spacing-and-grid-systems/symmetric-perspective-horizon-grid`, `@references/03-detailed-style-definition/color-systems/complementary-split`, `@references/04-page-and-asset-production/vectors/classic-column-and-arch-silhouette`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$100$ | `70` | Minimum luminance contrast for enigmatic captions over atmospheric skies |
| `radius_scale` | multiplier | $0.0$–$1.5$ | `1.0` | Corner radius multiplier (arch silhouettes and softly framed plates) |

## Formula & Procedural Algorithm
One-point perspective horizon $y_h \in [0.55h, 0.72h]$ anchors elongated cast shadows at solar elevation $\alpha \in [8^\circ, 18^\circ]$ while floating foreground symbols violate scale $S_{\text{paradox}} \ge 3.5\times$:
$$x_{\text{shadow}} = x_0 + \frac{h_{\text{obj}}}{\tan(\alpha)}, \quad y_h = 0.64 \cdot H$$

```text
function compose_surrealist_scene(w, h, horizon_ratio = 0.64):
  y_h = h * horizon_ratio
  draw_twilight_sky(y = 0 .. y_h, gradient = ["oklch(0.32 0.09 250)", "oklch(0.76 0.11 65)"])
  draw_perspective_plane(y = y_h .. h, vanishing_pt = (w * 0.5, y_h))
  place_paradox_silhouette(scale = 3.5, shadow_angle_deg = 12)
  set_enigmatic_title(tracking = "+0.10em", placement = "lower-margin")
```

## Grounded References & Standards
- **Metaphysical & Surrealist Visual Poetics**, *One-Point Horizon Paradox & Uncanny Scale Juxtaposition*.
- **APCA Contrast Guidelines**, *Display Caption Legibility Over Atmospheric Gradients*.
