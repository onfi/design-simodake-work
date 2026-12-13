# Style Deep-Dive: Glassmorphism

`@references/02-rough-visual-competition/styles/glassmorphism(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.38, Radius: 16px, Border: 1px, Shadow: 20px, Chroma: 0.16, TypeRatio: 1.200, Media: 0.35, Motion: 0.35)`
- **Surface Formula**: Translucent fill `oklch(L C h / 0.18 - 0.65)` + backdrop blur $\sigma \in [12, 24]\text{ px}$ + `1px` specular light-catching edge (`oklch(1 0 0 / 0.25)`).
- **Depth**: Requires a vivid underlying layer (Aurora mesh or media) for the frosted blur to register visually.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/atmospheric-mesh-gradient-stops`, `@references/03-detailed-style-definition/typography/neo-grotesque-system`, `@references/04-page-and-asset-production/layouts/expressive-spatial-layered`.

- Keep glass surface opacity high enough (or add a local scrim) so overlaid text maintains APCA $|L^c| \ge 75$ regardless of what scrolls behind it.
- Limit simultaneous blurred layers to $\le 3$ per viewport for GPU frame-rate stability.

- **Signature Colors (Main / Sub / Polarity)**: `main=#7928ca`, `sub=#00dfd8`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `nest`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=nest, partition_mode=dominant)`; rounded rectangular translucent planes nested over a vivid underlying backdrop, bounded by a `visible rule` (`1px` specular light-catching edge) and soft depth shadow. Partition ratios via Phase 4 layouts (`@references/04-page-and-asset-production/layouts/expressive-spatial-layered`). |
| **Fill** | Dominant face = `gradient` (`@references/03-detailed-style-definition/color-systems/atmospheric-mesh-gradient-stops`) or `photo` (vivid underlying layer required for backdrop blur to register); supporting faces = translucent `solid field` planes with backdrop blur (`alpha` 0.18–0.65). `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=hairline, adjacency_mode=tonal_step)`. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (frosted glass planes sit over the underlying backdrop, edged by a `1px` specular `rule`). Difference = `step` (backdrop blur and translucent tint step over the underlying layer). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = underlying vivid backdrop by area, with up to three simultaneous blurred glass planes carrying foreground content. Depth order = glass planes sit above the vivid backdrop (with optional local scrims beneath text). Echo, Balance: Not specified. |

## Formula & Procedural Algorithm
```text
function render_glass_plane(x, y, w, h, blur_sigma = 16, alpha = 0.45):
  assert blur_sigma >= 12 and blur_sigma <= 24
  backdrop_blur(x, y, w, h, sigma = blur_sigma)
  draw_rect(x, y, w, h, fill = oklch(0.98, 0.01, h0, alpha), radius = 16)
  draw_border(x, y, w, h, width = 1, color = oklch(1.0, 0, 0, 0.25))
```
- **Legibility Invariant**: Verify APCA $|L^c| \ge 75$ over the brightest possible background pixel behind the glass plane.

## Grounded References & Standards
- **Fluid Interface Spring Physics** (translucent material layering).
- **Andrew Somers / Myndex**, *APCA* contrast over variable backdrops.
