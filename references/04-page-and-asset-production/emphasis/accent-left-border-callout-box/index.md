# Emphasis: Accent Left Border Callout Box

`@references/04-page-and-asset-production/emphasis/accent-left-border-callout-box(border_width_px=4, bg_tint_alpha=0.08, padding_px=16)`

## Intent & Definition
Frames a note, warning, or key takeaway with a thick vertical accent bar on the leading edge and a subtle tinted background, creating clear visual separation without heavy four-sided boxing.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `border_width_px` | `px` | $3\text{–}6$ | `4` | Thickness of the leading-edge accent bar |
| `bg_tint_alpha` | alpha | $0.05\text{–}0.14$ | `0.08` | Subtle surface tint derived from accent hue |
| `padding_px` | `px` | $12\text{–}24$ | `16` | Internal content padding |

## Formula & Procedural Algorithm
The callout pairs a full-height leading bar of width $w_{\text{bar}}$ with a low-chroma tinted container:
$$C_{\text{bg}} = \text{oklch}\!\left(L_{\text{surface}} \pm 0.03,\; 0.02,\; h_{\text{accent}}\right)$$

```text
function render_accent_callout(box_rect, accent_hue, border_w = 4, pad = 16):
  fill_rect(box_rect, oklch(0.96, 0.02, accent_hue))
  draw_rect(box_rect.x, box_rect.y, border_w, box_rect.h, oklch(0.55, 0.16, accent_hue))
  set_padding(box_rect, left = pad + border_w, right = pad, top = pad, bottom = pad)
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (Accent borders for callouts and alerts).
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ for body text on tinted callout surfaces).
