# Style Deep-Dive: Symbolic Painterly Poster

`@references/02-rough-visual-competition/styles/symbolic-painterly-poster(contrast_floor=72, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.24, Radius: 2px, Border: 0px, Shadow: 0px, Chroma: 0.20, TypeRatio: 1.500, Media: 0.65, Motion: 0.20)`
- Modernist travel-and-exhibition poster aesthetic built from simplified geometric planes, airbrushed tonal gradients, bold monumental silhouettes, and integrated architectural display lettering.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/oversized-display-poster`, `@references/03-detailed-style-definition/color-systems/grainy-film-gradient`, `@references/03-detailed-style-definition/surfaces-and-elevation/paper-grain-and-tactile-noise`, `@references/04-page-and-asset-production/layouts/full-bleed-editorial-hero`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#d63026`, `sub=#1b3b7a`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$100$ | `72` | Minimum luminance contrast for monumental display lettering against sky/sea planes |
| `radius_scale` | multiplier | $0.0$–$1.2$ | `1.0` | Corner radius multiplier (broad geometric arcs and crisp poster edges) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho` + `curve`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=dominant)`; broad poster field (`2px` radius, `0px` border) divided by simplified geometric planes and monumental curved silhouettes, with `color-field edge`s and no drawn rules. Partition ratios via `@references/04-page-and-asset-production/layouts/full-bleed-editorial-hero`. |
| **Fill** | Dominant face = `gradient` (simplified 3-stop lithographic airbrush gradient planes with fine stipple grain); supporting faces = `solid field` monumental silhouettes and integrated architectural display `type only` in top/bottom bands. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=gradient_directed, edge_mode=none, adjacency_mode=strict_distinct)`, `@references/03-detailed-style-definition/color-systems/grainy-film-gradient`, `@references/03-detailed-style-definition/surfaces-and-elevation/paper-grain-and-tactile-noise`. |
| **Face Relations** | *Adjacent*: Boundary = `field edge` (simplified geometric planes and silhouettes meet cleanly without strokes) or `overlap` (monumental silhouette and display type over the gradient plane). Difference = `distinct` (dark monumental silhouette against luminous stippled gradient planes). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = stippled gradient sky/sea plane and monumental silhouette by area. Depth order = monumental silhouette and display lettering sit above the background gradient plane, unified by a lithograph paper-grain overlay. Echo, Balance: Not specified. |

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
