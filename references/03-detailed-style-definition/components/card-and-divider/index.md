# Component: Card and Divider

`@references/03-detailed-style-definition/components/card-and-divider(padding_px=24, radius_px=16, divider_px=1)`

## Intent & Definition
- Contained surface unit (**Card**) grouping a single coherent subject (header, media, body, footer actions) and structural separator (**Divider**) establishing hierarchy with minimal visual noise.
- Enforces concentric inner corner radii and avoids nesting cards inside cards.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `padding_px` | px | $16$–$32$ | `24` | Internal card padding |
| `radius_px` | px | $0$–$24$ | `16` | Outer card corner radius |
| `divider_px` | px | $1$–$2$ | `1` | Hairline divider thickness |

## Formula & Procedural Algorithm
Concentric inner radius $r_{\text{in}}$ prevents awkward corner pinching:
$$r_{\text{in}} = \max(0,\; r_{\text{out}} - P_{\text{card}})$$

```text
function render_card(header, body, footer, pad = 24, r_out = 16):
  draw_surface(padding = pad, radius = r_out, border = 1)
  if header: draw_slot(header)
  draw_slot(body)
  if footer:
    draw_divider(thickness = 1, role = "separator")
    draw_slot(footer)
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA `separator` Role* & *HTML `<hr>` Element*.
- **Heydon Pickering**, *Every Layout — The Box Primitive*.
