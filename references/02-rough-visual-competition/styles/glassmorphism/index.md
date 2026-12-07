# Style Deep-Dive: Glassmorphism

`@references/02-rough-visual-competition/styles/glassmorphism(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.38, Radius: 16px, Border: 1px, Shadow: 20px, Chroma: 0.16, TypeRatio: 1.200, Media: 0.35, Motion: 0.35)`
- **Surface Formula**: Translucent fill `oklch(L C h / 0.18 - 0.65)` + backdrop blur $\sigma \in [12, 24]\text{ px}$ + `1px` specular light-catching edge (`oklch(1 0 0 / 0.25)`).
- **Depth**: Requires a vivid underlying layer (Aurora mesh or media) for the frosted blur to register visually.

- Keep glass surface opacity high enough (or add a local scrim) so overlaid text maintains APCA $|L^c| \ge 75$ regardless of what scrolls behind it.
- Limit simultaneous blurred layers to $\le 3$ per viewport for GPU frame-rate stability.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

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
