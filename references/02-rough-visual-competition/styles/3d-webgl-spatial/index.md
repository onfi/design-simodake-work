# Style Deep-Dive: 3D & WebGL Spatial

`@references/02-rough-visual-competition/styles/3d-webgl-spatial(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.35, Radius: 12px, Border: 1px, Shadow: 28px, Chroma: 0.16, TypeRatio: 1.250, Media: 0.65, Motion: 0.75)`
- **Composition**: Hero centerpiece occupies $45\% - 65\%$ of viewport with clean negative space on one side for the 3-second copy tuple.
- **Lighting**: 3-point PBR lighting (key, fill, rim) matching the page's light/dark polarity.

- Pre-allocate exact viewport dimensions ($\text{CLS} = 0$), defer heavy WebGL initialization until after LCP, and provide a crisp static fallback image.
- Respect `reduced-motion` by disabling continuous camera rotation.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Formula & Procedural Algorithm
```text
function render_spatial_hero(W, H, object_bounds, is_reduced_motion):
  reserve_aspect_box(w = 0.55 * W, h = 0.75 * H)   // CLS = 0
  setup_3point_lights(key_ratio = 1.0, fill_ratio = 0.4, rim_ratio = 0.7)
  if is_reduced_motion: render_static_frame(angle = 0)
  else:                 animate_camera_orbit(damping = 0.9, max_deg = 12)
```
- **Performance Budget**: Defer WebGL init until after LCP; provide static `AVIF`/`WebP` fallback.

## Grounded References & Standards
- **Core Web Vitals**, *Core Web Vitals* ($\text{LCP} \le 2.5\text{ s}$, $\text{CLS} \le 0.10$).
- **W3C**, *CSS Media Queries Level 5* (`prefers-reduced-motion`).
