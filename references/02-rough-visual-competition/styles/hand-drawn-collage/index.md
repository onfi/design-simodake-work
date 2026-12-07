# Style Deep-Dive: Hand-Drawn & Scrapbook / Collage

`@references/02-rough-visual-competition/styles/hand-drawn-collage(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.25, Radius: 2px, Border: 1.5px organic, Shadow: 6px paper, Chroma: 0.18, TypeRatio: 1.333, Media: 0.65, Motion: 0.35)`
- **Geometry**: Intentional rotations $\theta \in [-4^\circ, +4^\circ]$ on sticker/callout layers while keeping body copy horizontal ($\theta = 0^\circ$) for readability.
- **Texture**: Cutout silhouettes, paper-grain overlays, tape corners, and hand-drawn SVG/vector strokes.

- Keep all interactive controls (buttons, nav, forms) on clean, predictable hitboxes ($\ge 44\text{ dp}$) even when decorative layers overlap.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Formula & Procedural Algorithm
```text
function render_collage_layer(items, body_blocks):
  for item in items:
    theta = clamp(-4, random_angle(), +4)
    draw_rotated_cutout(item, angle_deg = theta, shadow = (2, 4, 6, oklch(0.2, 0, 0, 0.15)))
  for block in body_blocks:
    draw_horizontal(block, angle_deg = 0, hitbox_min = 44)
```
- **Legibility Guard**: Interactive buttons and body text remain strictly horizontal ($\theta = 0^\circ$).

## Grounded References & Standards
- **W3C**, *WCAG 2.2 SC 2.5.8* target size invariants.
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (horizontal body legibility).
