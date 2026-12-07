# Cover

`@references/00-layout-primitives/cover(min_height=100dvh, padding=1.5rem, center_slot=h1)`

## Intent & Definition
Frames a hero or splash section with a minimum height (typically $100\text{ dvh}$), pinning optional header and footer slots to the top and bottom edges while vertically centering the primary focal block. Use `Cover` for above-the-fold hero sections, splash screens, and full-height section dividers. Do not use `Cover` for standard scrolling article bodies.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `min_height` | length (`dvh` / `px`) | `60dvh`–`100dvh` | `100dvh` | Minimum height of the cover container |
| `padding` | length (`rem` / `px`) | `16px`–`48px` | `1.5rem` | Outer safe padding around all slots |
| `center_slot` | string | CSS selector / slot | `h1` | Primary focal element centered vertically |

## Formula & Procedural Algorithm
Vertical centering offset for the primary focal block of height $h_{\text{focal}}$:
$$H_{\text{cover}} \ge H_{\min}, \quad y_{\text{center}} = \frac{H_{\text{cover}} - h_{\text{focal}}}{2}$$

```text
function layout_cover(cover_H, padding, top_slot, focal_slot, bottom_slot):
  if top_slot: place(top_slot, x = padding, y = padding)
  focal_y = (cover_H - focal_slot.height) / 2
  place(focal_slot, x = padding, y = focal_y)
  if bottom_slot: place(bottom_slot, x = padding, y = cover_H - padding - bottom_slot.height)
```

## Grounded References & Standards
- **Heydon Pickering & Andy Bell**, *Every Layout* — *The Cover* (auto-margin vertical centering with top/bottom slots).
- **W3C CSS Values and Units Level 4** — dynamic viewport height (`dvh`) for mobile browser chrome safety.
