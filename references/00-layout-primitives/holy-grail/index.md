# Holy Grail Layout

`@references/00-layout-primitives/holy-grail(left_w=220px, right_w=240px, collapse_w=768px)`

## Intent & Definition
Classic 3-column-plus-header/footer application shell: full-width `header`, 3-column middle (`left_sidebar` + fluid `main` + `right_sidebar`), and full-width `footer`, collapsing cleanly to a single vertical column below `collapse_w`. Use `Holy Grail` for documentation portals, IDE/admin shells, and editorial portals with dual rails. Do not use `Holy Grail` for simple marketing landing pages.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `left_w` | length (`px` / `rem`) | `160px`–`320px` | `220px` | Width of the leading navigation rail |
| `right_w` | length (`px` / `rem`) | `160px`–`320px` | `240px` | Width of the trailing TOC/inspector rail |
| `collapse_w` | length (`px`) | `640px`–`1024px` | `768px` | Container width below which sidebars stack vertically |

## Formula & Procedural Algorithm
Fluid center track width in desktop mode ($W_{\text{container}} \ge W_{\text{collapse}}$):
$$W_{\text{main}} = W_{\text{container}} - W_{\text{left}} - W_{\text{right}} - 2g$$

```text
function layout_holy_grail(container_W, left_w, right_w, collapse_w, gap, header, left, main, right, footer):
  place(header, x = 0, y = 0, w = container_W)
  y = header.height + gap
  if container_W >= collapse_w:
    main_w = container_W - left_w - right_w - 2 * gap
    place(left, x = 0, y = y, w = left_w)
    place(main, x = left_w + gap, y = y, w = main_w)
    place(right, x = left_w + main_w + 2 * gap, y = y, w = right_w)
    y += max(left.height, main.height, right.height) + gap
  else:
    for slot in [main, left, right]:
      place(slot, x = 0, y = y, w = container_W)
      y += slot.height + gap
  place(footer, x = 0, y = y, w = container_W)
```

## Grounded References & Standards
- **Jen Simmons (2018)**, *Intrinsic Web Design* — CSS Grid `auto 1fr auto` / `minmax(200px, 1fr) 3fr minmax(200px, 1fr)` Holy Grail.
- **W3C CSS Grid Layout Module Level 1** — 2D track placement.
