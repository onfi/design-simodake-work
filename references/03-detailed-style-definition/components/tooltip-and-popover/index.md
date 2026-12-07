# Component: Tooltip and Popover

`@references/03-detailed-style-definition/components/tooltip-and-popover(hover_delay_ms=250, offset_px=8, max_width_px=280)`

## Intent & Definition
- Lightweight floating micro-overlays: non-interactive tooltips for brief icon/control labels on hover/focus, and interactive popovers for rich menus, filters, or contextual forms on click.
- Flips automatically when colliding with viewport edges to stay fully legible.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `hover_delay_ms` | ms | $150$–$400$ | `250` | Delay before showing tooltip on pointer hover |
| `offset_px` | px | $4$–$12$ | `8` | Gap between anchor element and floating surface |
| `max_width_px` | px | $200$–$360$ | `280` | Maximum tooltip text wrap width |

## Formula & Procedural Algorithm
Viewport collision check flips placement from preferred side $s$ to opposite side $\bar{s}$ when overflow occurs:
$$\text{overflow}_{\text{top}} = (y_{\text{anchor}} - H_{\text{tip}} - d_{\text{offset}} < 0) \implies \text{side} \leftarrow \text{bottom}$$

```text
function position_floating(anchor_rect, tip_size, preferred = "top", offset = 8):
  pos = compute_coords(anchor_rect, tip_size, preferred, offset)
  if collides_viewport(pos):
    pos = compute_coords(anchor_rect, tip_size, opposite(preferred), offset)
  return clamp_horizontal_to_viewport(pos, margin = 8)
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA APG — Tooltip Pattern* & *HTML `popover` Attribute*.
- **W3C**, *WCAG 2.2 SC 1.4.13 Content on Hover or Focus* (dismissible, hoverable, persistent).
