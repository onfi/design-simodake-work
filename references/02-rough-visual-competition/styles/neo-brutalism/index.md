# Style Deep-Dive: Neo-Brutalism

`@references/02-rough-visual-competition/styles/neo-brutalism(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.28, Radius: 0-4px, Border: 3px, Shadow: 0px blur (4,4) offset, Chroma: 0.25, TypeRatio: 1.250, Media: 0.30, Motion: 0.40)`
- **Geometry**: Thick solid borders (`2px–4px` ink), hard zero-blur offset shadows `(4px, 4px, 0px, ink)`.
- **Color**: Stark off-white or pastel ground + pure black ink + hyper-vibrant clashing accents ($C \in [0.20, 0.28]$).

- **Tactile Press Physics**: On `:active`, translate `(+2px, +2px)` and shrink offset shadow to `(2px, 2px, 0px)`.
- **Contrast Guard**: Set text inside bright yellow/lime/pink blocks in pure black (`oklch(0.12 0 0)`) so APCA $|L^c| \ge 75$ holds.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Formula & Procedural Algorithm
```text
function render_brutalist_card(x, y, w, h, fill_oklch, is_pressed = false):
  offset = 2 if is_pressed else 4
  dx = 2 if is_pressed else 0
  draw_rect(x + dx + offset, y + dx + offset, w, h, fill = oklch(0.12, 0, 0)) // Hard shadow
  draw_rect(x + dx, y + dx, w, h, fill = fill_oklch, border = 3, border_color = oklch(0.12, 0, 0))
```
- **Shadow Invariant**: $\sigma_{\text{blur}} = 0\text{ px}$ always; high-chroma fills ($C \in [0.20, 0.28]$) paired with pure black ink.

## Grounded References & Standards
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ high-chroma surface legibility).
- **W3C**, *WCAG 2.2 SC 2.5.8* target size invariants.
