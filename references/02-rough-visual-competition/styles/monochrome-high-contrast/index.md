# Style Deep-Dive: Monochrome High-Contrast

`@references/02-rough-visual-competition/styles/monochrome-high-contrast(contrast_floor=90, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.44, Radius: 0px, Border: 1px, Shadow: 0px, Chroma: 0.00, TypeRatio: 1.500, Media: 0.40, Motion: 0.25)`
- Strict adherence to pure black, white, and neutral grays ($C = 0$) punctuated by dramatic typographic scale jumps and subtle surface grain. Ideal for architecture, luxury fashion, photography portfolios, and stark minimalist statements.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $75$–$106$ | `90` | High-contrast monochrome luminance floor |
| `radius_scale` | multiplier | $0.0$–$1.5$ | `1.0` | Corner radius multiplier (`0px` default) |

## Formula & Procedural Algorithm
Zero-chroma lightness polarity and dramatic display-to-body ratio:
$$C = 0, \quad |L^c| \ge 90, \quad \frac{f_{\text{display}}}{f_{\text{body}}} \ge 3.0$$

```text
function render_monochrome_section(bg_is_dark, display_text, body_text):
  bg = oklch(0.08, 0, 0) if bg_is_dark else oklch(0.98, 0, 0)
  fg = oklch(0.98, 0, 0) if bg_is_dark else oklch(0.08, 0, 0)
  draw_rect(0, 0, W, H, fill = bg)
  draw_text(display_text, color = fg, scale = 3.2)
  draw_text(body_text, color = fg, scale = 1.0)
```

## Grounded References & Standards
- **Awwwards & CSS Design Awards (2024–2026)**, *Monochrome & High-Contrast Minimalism*.
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 90$ polar contrast).
