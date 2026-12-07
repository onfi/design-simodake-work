# Style Deep-Dive: Symbolic Painterly Poster

`@references/02-rough-visual-competition/styles/symbolic-painterly-poster(contrast_floor=72, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.24, Radius: 2px, Border: 0px, Shadow: 0px, Chroma: 0.20, TypeRatio: 1.500, Media: 0.65, Motion: 0.20)`
- Modernist travel-and-exhibition poster aesthetic built from simplified geometric planes, airbrushed tonal gradients, bold monumental silhouettes, and integrated architectural display lettering.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/oversized-display-poster`, `@references/03-detailed-style-definition/color-systems/grainy-film-gradient`, `@references/03-detailed-style-definition/surfaces-and-elevation/paper-grain-and-tactile-noise`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$100$ | `72` | Minimum luminance contrast for monumental display lettering against sky/sea planes |
| `radius_scale` | multiplier | $0.0$–$1.2$ | `1.0` | Corner radius multiplier (broad geometric arcs and crisp poster edges) |

## Formula & Procedural Algorithm
Monumental silhouette planes use simplified 3-stop lithographic gradients with fine stipple grain $\sigma_{\text{grain}} \in [0.06, 0.14]$ and integrated top/bottom display bands:
$$G(t) = \text{oklch}\big(L_0 + t(L_1 - L_0),\; C_0,\; H_0\big) + \mathcal{N}(0, \sigma_{\text{grain}}^2)$$

```text
function paint_symbolic_poster(w, h):
  draw_stippled_gradient_plane(0, 0, w, h * 0.72, stops = ["#1B3B6F", "#4E8098", "#E6B89C"])
  draw_monumental_silhouette(scale = 0.68, anchor = "bottom-center", fill = "#141A24")
  set_architectural_display_type(text = "DESTINATION", y = h * 0.08, tracking = "+0.08em", uppercase = true)
  overlay_lithograph_paper_grain(opacity = 0.10)
```

## Grounded References & Standards
- **Interwar Modernist Lithographic Poster Design**, *Cubist-Simplified Planes & Airbrush Gradation*.
- **OKLCH Perceptual Color Space**, *Smooth Luminance Interpolation Without Muddy Midpoints*.
