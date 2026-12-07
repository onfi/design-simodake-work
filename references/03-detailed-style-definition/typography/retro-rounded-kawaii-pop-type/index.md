# Typography: Retro Rounded Kawaii Pop Type

`@references/03-detailed-style-definition/typography/retro-rounded-kawaii-pop-type(corner_radius_ratio=0.42, outline_em=0.08, bounce_offset_em=0.10)`

## Intent & Definition
Playful, soft-edged display lettering combining generous terminal rounding, chunky sticker outlines, and a gentle alternating vertical baseline bounce. Evokes nostalgic pop graphics, confectionery packaging, and friendly character-driven interfaces while preserving clear outer contour separation.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `corner_radius_ratio` | ratio to stroke | $0.25 - 0.50$ | `0.42` | Terminal and corner rounding radius relative to stroke width |
| `outline_em` | em | $0.04 - 0.14$ | `0.08` | Outer sticker stroke thickness around each glyph |
| `bounce_offset_em` | em | $0.00 - 0.20$ | `0.10` | Alternating vertical baseline oscillation amplitude |

## Formula & Procedural Algorithm
For character index $i$ at size $f_0$ with stroke width $w_s$:

$$r_c = \rho_c \cdot w_s, \qquad \Delta_{\text{out}} = f_0 \cdot \text{outline}_{\text{em}}, \qquad y_i = y_0 + (-1)^i \cdot (b_{\text{em}} \cdot f_0)$$

```text
function style_retro_rounded_pop(text, f0 = 48, corner_radius_ratio = 0.42, outline_em = 0.08, bounce_offset_em = 0.10):
  stroke_w = round(f0 * 0.14, 1)
  corner_r = round(stroke_w * clamp(corner_radius_ratio, 0.25, 0.50), 1)
  outline_px = round(f0 * outline_em, 1)
  glyphs = []
  for i, ch in enumerate(text):
    y_off = round(((-1) ** i) * bounce_offset_em * f0, 1)
    tilt = 3.0 if (i % 2 == 0) else -3.0
    glyphs.append({ char: ch, size_px: f0, corner_radius_px: corner_r, outline_px: outline_px, y_offset_px: y_off, tilt_deg: tilt })
  return glyphs
```

## Grounded References & Standards
- **Rounded Display & Sticker-Outline Lettering** (softened stroke terminals, offset contour halos, and rhythmic baseline bounce).
- **W3C**, *WCAG 2.2* / *APCA* (contrast between glyph fill, outer sticker stroke, and canvas background).
