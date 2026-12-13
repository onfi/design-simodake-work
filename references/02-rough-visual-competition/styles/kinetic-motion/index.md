# Style Deep-Dive: Kinetic Typography & Motion-Led

`@references/02-rough-visual-competition/styles/kinetic-motion(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.35, Radius: 8px, Border: 1px, Shadow: 12px, Chroma: 0.18, TypeRatio: 1.414, Media: 0.25, Motion: 0.90)`
- **Physics & Curves**: Damped harmonic oscillator ($\zeta \in [0.75, 1.0]$) for UI reveals; emphasized decelerate `cubic-bezier(0.05, 0.7, 0.1, 1.0)` for entrances; GPU-composited properties only (`transform`, `opacity`).
- **Scroll Choreography**: Map scroll progress $t \in [0, 1]$ to scale, parallax, or horizontal ticker offset without hijacking native scroll velocity.
- **Mandatory Reduced-Motion Fallback**: Under `prefers-reduced-motion: reduce`, replace all spatial translations/rotations with $\le 150\text{ ms}$ opacity cross-fades.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/high-contrast-apca-accessible`, `@references/03-detailed-style-definition/typography/kinetic-animated-typography`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes`, `@references/04-page-and-asset-production/layouts/kinetic-type-poster-hero`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#4f46e5`, `sub=#a3e635`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho` + `nest`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=dominant)` with `nest`ed `8px`-rounded cards and horizontal ticker `strip`s; Visibility = `visible rule` (`1px` border) and `gap` (generous whitespace). Ratios via `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids` or the Phase 4 partition catalog. |
| **Fill** | Dominant face is a clean `solid field` ground; supporting cards carry `solid field` surfaces (`12px` shadow) and `type only` kinetic display headlines. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=hairline, adjacency_mode=tonal_step)` with `@references/03-detailed-style-definition/color-systems/high-contrast-apca-accessible`. `gradient`, `photo`, `pattern`: Not specified. |
| **Face Relations** | *Adjacent*: Boundary = `gap` and `rule` (`1px` card border). Difference = `step` or `shared` between ground and elevated `12px`-shadowed cards. Alternation, Junction: Not specified. *Non-adjacent*: Dominance = ground by area; large kinetic display type (`1.414` scale ratio) leads hierarchy. Echo, Balance: Not specified. Depth order = scroll-revealed cards (`12px` shadow) and parallax layers sit above the static ground. |

## Formula & Procedural Algorithm
```text
function render_kinetic_reveal(el, scroll_t, is_reduced_motion):
  if is_reduced_motion:
    set_opacity(el, clamp(0, scroll_t * 2, 1))
  else:
    dy = lerp(24, 0, cubic_bezier(0.05, 0.7, 0.1, 1.0, scroll_t))
    set_transform_y(el, dy)
```
- **GPU Constraint**: Animate only `transform` and `opacity`; never animate `width`, `height`, or `margin`.

## Grounded References & Standards
- **Fluid Interface Spring Physics** (interruptible spring physics).
- **Emphasized Easing & Motion Standards** (`cubic-bezier(0.05, 0.7, 0.1, 1)`).
- **W3C**, *CSS Media Queries Level 5* (`prefers-reduced-motion`).
