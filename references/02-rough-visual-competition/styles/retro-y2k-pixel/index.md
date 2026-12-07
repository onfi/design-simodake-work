# Style Deep-Dive: Retro, Y2K & Pixel Revival

`@references/02-rough-visual-competition/styles/retro-y2k-pixel(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.25, Radius: 0-4px, Border: 2px beveled/solid, Shadow: 4px hard, Chroma: 0.20, TypeRatio: 1.250, Media: 0.45, Motion: 0.40)`
- **Surface Details**: Beveled window borders, dithered gradients, bitmap/monospace display accents, subtle CRT scanline or paper-grain overlays.

- Never mimic 1990s tiny $10\text{ px}$ bitmap text for body copy; keep body $\ge 15 - 16\text{ px}$ with APCA $|L^c| \ge 75$ and full responsive stacking on mobile.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Formula & Procedural Algorithm
```text
function render_retro_window(x, y, w, h, title, body_text):
  draw_rect(x, y, w, h, fill = oklch(0.92, 0.01, 90), border = 2, bevel = true)
  draw_titlebar(x, y, w, h = 28, title = title, font = "monospace")
  draw_body(body_text, font_size_min = 16, apca_min = 75)
```
- **Readability Guard**: Keep body copy $\ge 15 - 16\text{ px}$ with APCA $|L^c| \ge 75$; never use tiny $10\text{ px}$ bitmap text for prose.

## Grounded References & Standards
- **W3C**, *WCAG 2.2 AA* readable body scale & contrast.
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style*.
