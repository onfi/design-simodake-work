# Style Deep-Dive: 3D & WebGL Spatial

`@references/02-rough-visual-competition/styles/3d-webgl-spatial(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.35, Radius: 12px, Border: 1px, Shadow: 28px, Chroma: 0.16, TypeRatio: 1.250, Media: 0.65, Motion: 0.75)`
- **Composition**: Hero centerpiece occupies $45\% - 65\%$ of viewport with clean negative space on one side for the 3-second copy tuple.
- **Lighting**: 3-point PBR lighting (key, fill, rim) matching the page's light/dark polarity.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/adaptive-light-dark-inversion`, `@references/03-detailed-style-definition/typography/neo-grotesque-system`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`.

- Pre-allocate exact viewport dimensions ($\text{CLS} = 0$), defer heavy WebGL initialization until after LCP, and provide a crisp static fallback image.
- Respect `reduced-motion` by disabling continuous camera rotation.

- **Signature Colors (Main / Sub / Polarity)**: `main=#38bdf8`, `sub=#8b5cf6`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho` + `nest`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=dominant)` splitting the hero into a `nest`ed spatial WebGL centerpiece viewport (`12px` corners, `1px` border) and an adjacent negative-space copy column; Visibility = `gap` (negative space separating centerpiece and copy) and `visible rule` (`1px` frame border). Ratios via `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids` or the Phase 4 partition catalog. |
| **Fill** | Dominant ground is a clean `solid field` matching light/dark polarity via `@references/03-detailed-style-definition/color-systems/adaptive-light-dark-inversion`; centerpiece viewport carries a rendered 3D PBR spatial scene with `gradient` 3-point lighting falloff, paired with `type only` copy in the negative-space zone. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=hairline, adjacency_mode=strict_distinct)`. `pattern`: Not specified. |
| **Face Relations** | *Adjacent*: Boundary = `gap` (negative space between 3D centerpiece and copy tuple) and `rule` (`1px` viewport border). Difference = `distinct` (lit 3D spatial viewport against clean negative-space ground). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = 3D spatial centerpiece dominates by visual weight; clean negative space balances it. Echo: Not specified. Balance = `asymmetric counterweight` (centerpiece on one side, copy tuple on the other). Depth order = 3D centerpiece (`28px` shadow) sits above the page ground. |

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
