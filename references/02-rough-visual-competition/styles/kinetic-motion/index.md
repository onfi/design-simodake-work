# Style Deep-Dive: Kinetic Typography & Motion-Led

`@references/02-rough-visual-competition/styles/kinetic-motion(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.35, Radius: 8px, Border: 1px, Shadow: 12px, Chroma: 0.18, TypeRatio: 1.414, Media: 0.25, Motion: 0.90)`
- **Physics & Curves**: Damped harmonic oscillator ($\zeta \in [0.75, 1.0]$) for UI reveals; emphasized decelerate `cubic-bezier(0.05, 0.7, 0.1, 1.0)` for entrances; GPU-composited properties only (`transform`, `opacity`).
- **Scroll Choreography**: Map scroll progress $t \in [0, 1]$ to scale, parallax, or horizontal ticker offset without hijacking native scroll velocity.

- **Mandatory Reduced-Motion Fallback**: Under `prefers-reduced-motion: reduce`, replace all spatial translations/rotations with $\le 150\text{ ms}$ opacity cross-fades.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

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
