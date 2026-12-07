# Typography: Brutalist & Experimental Display

`@references/03-detailed-style-definition/typography/brutalist-experimental-display(scale_jump=3.5, rotation_deg=0.0, contrast_floor=75)`

## Intent & Definition
Anti-ornamental, high-tension typography that intentionally breaks conventional symmetry—using extreme scale jumps, raw monospaced or grotesque pairings, tight negative leading, and asymmetric edge-bleed placement while maintaining accessible contrast.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_jump` | ratio | $2.5 - 6.0$ | `3.5` | Ratio between primary display headline and body copy |
| `rotation_deg` | degrees | $-15.0 - 15.0$ | `0.0` | Optional angular tilt for structural tension |
| `contrast_floor` | APCA $|L^c|$ | $60 - 95$ | `75` | Minimum luminance contrast for readability |

## Formula & Procedural Algorithm
Given body size $f_0$ and extreme scale jump $J$:

$$f_{\text{hero}} = f_0 \cdot J, \qquad L_{\text{hero}} = \text{clamp}(0.95 - 0.02 \cdot (J - 2.5),\ 0.82,\ 0.95)$$

```text
function style_brutalist_display(f0 = 16, scale_jump = 3.5, rotation_deg = 0.0):
  hero_px = round(f0 * scale_jump, 1)
  leading = clamp(round(0.95 - 0.02 * (scale_jump - 2.5), 2), 0.82, 0.95)
  return { hero_px: hero_px, body_px: f0, leading: leading, tracking_em: -0.04, rotation_deg: rotation_deg }
```

## Grounded References & Standards
- **Wolfgang Weingart (2000)**, *My Way to Typography* (experimental Swiss/New Wave typographic tension).
- **W3C**, *WCAG 2.2* / *APCA* (contrast floor enforcement).
