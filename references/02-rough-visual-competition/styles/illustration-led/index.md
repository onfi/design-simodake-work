# Style Deep-Dive: Illustration-Led

`@references/02-rough-visual-competition/styles/illustration-led(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.40, Radius: 12px, Border: 1px, Shadow: 8px, Chroma: 0.16, TypeRatio: 1.250, Media: 0.55, Motion: 0.40)`
- **System Consistency**: Lock global illustration invariants—stroke weight ($2\text{ px}$), corner roundness, perspective angle (flat $0^\circ$ vs. isometric $30^\circ$), and shared 6-role palette tokens.
- **Metaphor**: Prefer bespoke geometric diagrams, architectural line-art, or tactile textured vectors over generic flat characters.

- Pair spot illustrations cleanly with concise microcopy and empty/onboarding states; normalize SVG `viewBox` and use `currentColor` where theme-adaptive.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Formula & Procedural Algorithm
```text
function render_spot_illustration(viewBox = 240, stroke_w = 2.0, palette_tokens):
  set_stroke(width = stroke_w, cap = "round", join = "round", color = palette_tokens.ink)
  draw_primary_contours(snap_to_grid = 4)
  draw_spot_fills(color = palette_tokens.primary_container, offset = (4, 4))
```
- **Theme Parity**: Bind strokes to `currentColor` so light/dark mode switches automatically.

## Grounded References & Standards
- **W3C**, *SVG 2* (`viewBox`, `currentColor`, `aria-hidden` semantics).
- **Tonal Elevation Systems** icon & illustration keyline consistency.
