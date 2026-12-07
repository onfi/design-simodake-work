# Icon

`@references/00-layout-primitives/icon(size_em=0.85, gap_px=6)`

## Intent & Definition
Sizes inline vector icons relative to adjacent text (`0.75em`–`1.0em` cap-height parity) and separates icon from label by a micro-gap $g_{\text{micro}} \in [4, 8]\text{ px}$ with optical baseline alignment. Use `Icon` for button labels, inline links, and status badges. Do not use `Icon` for standalone decorative illustrations.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `size_em` | ratio (`em`) | `0.75`–`1.0` | `0.85` | Icon box size relative to adjacent font size (cap-height parity) |
| `gap_px` | length (`px`) | `4`–`8` | `6` | Micro-gap between icon and adjacent text label |

## Formula & Procedural Algorithm
Icon box size and vertical optical centering relative to text line-height $H_{\text{line}}$ and font size $f$:
$$S_{\text{icon}} = \text{size\_em} \cdot f, \quad y_{\text{icon}} = \frac{H_{\text{line}} - S_{\text{icon}}}{2}$$

```text
function layout_icon_label(font_size, line_height, size_em, gap_px, icon, label):
  s = size_em * font_size
  y_icon = (line_height - s) / 2
  place(icon, x = 0, y = y_icon, w = s, h = s)
  place(label, x = s + gap_px, y = 0)
```

## Grounded References & Standards
- **Heydon Pickering & Andy Bell**, *Every Layout* — *The Icon* (`0.75em`–`1em` cap-height metric parity).
