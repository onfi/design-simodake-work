# Style Deep-Dive: Playful Gamified Pop

`@references/02-rough-visual-competition/styles/playful-gamified-pop(contrast_floor=80, radius_scale=1.5)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.30, Radius: 20px, Border: 2px, Shadow: 0.25, Chroma: 0.22, TypeRatio: 1.333, Media: 0.55, Motion: 0.65)`
- **Color & Polarity**: High-saturation triadic or tetradic accents (`chroma >= 0.20`) anchored on a clean light canvas (`oklch(0.98 0.01 95)`) with crisp dark outlines (`oklch(0.18 0.02 260)`). Body APCA $|L^c| \ge 80$.
- **Typography**: Friendly *Rounded Geometric Sans* for headlines ($r = 1.333$) paired with crisp readable sans-serif for body copy and tabular numerals for scores/counters.
- **Spatial Rhythm**: Tactile pill buttons and chunky cards with `2px–3px` solid borders and hard offset drop-shadows (`0 4px 0`) that depress on active press.
- **Companion Techniques**: `@references/03-detailed-style-definition/surfaces-and-elevation/hard-offset-brutalist-shadow`, `@references/04-page-and-asset-production/motion-and-interaction/spring-physics-micro-interaction`, `@references/00-layout-primitives/cluster`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | `70–100` | `80` | Minimum text/icon luminance contrast floor |
| `radius_scale` | multiplier | `0.75–2.0` | `1.5` | Multiplier applied to base rounded-pill corner radius |

## Formula & Procedural Algorithm
- **Tactile Press Displacement**: Rest state offset $\Delta y_{\text{rest}} = 4\text{ px}$; active press translates element by $+\Delta y_{\text{rest}}$ while collapsing shadow to $0\text{ px}$.
```text
function render_gamified_control(box, is_pressed, base_R = 14, radius_scale = 1.5):
  R = base_R * radius_scale
  offset_y = 0 if is_pressed else 4
  translate_y = 4 if is_pressed else 0
  draw_hard_shadow(box, offset_x = 0, offset_y = offset_y, radius = R)
  draw_bordered_surface(box, translate_y = translate_y, border_px = 2, radius = R)
```

## Grounded References & Standards
- **Donald A. Norman (2013)**, *The Design of Everyday Things* (signifiers, immediate feedback, and tactile affordances).
- **Mihaly Csikszentmihalyi (1990)**, *Flow: The Psychology of Optimal Experience* (clear goals and immediate progress feedback).
