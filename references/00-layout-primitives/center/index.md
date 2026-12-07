# Center

`@references/00-layout-primitives/center(max_measure=65ch, gutter=16px, center_text=false)`

## Intent & Definition
Horizontally centers a content column while capping line measure at $W_{\max}$ for optimal reading ergonomics and preserving a minimum inline gutter $g_{\text{edge}}$ on narrow viewports. Use `Center` for prose columns, article bodies, and page-level content containers. Do not use `Center` to vertically center hero blocks (use `@references/00-layout-primitives/cover`).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `max_measure` | length (`ch` / `px`) | `45ch`–`75ch` (`30`–`40` CJK) | `65ch` | Maximum readable line width |
| `gutter` | length (`px` / `rem`) | $\ge 16\text{ px}$ | `16px` | Minimum horizontal safe padding on narrow viewports |
| `center_text` | boolean | `true \| false` | `false` | Whether inline text alignment is centered inside the column |

## Formula & Procedural Algorithm
Content width and horizontal offset:
$$W_{\text{content}} = \min(W_{\max},\ W_{\text{viewport}} - 2\,g_{\text{edge}}), \quad x_{\text{start}} = \frac{W_{\text{viewport}} - W_{\text{content}}}{2}$$

```text
function layout_center(viewport_W, max_measure, gutter, child):
  content_W = min(max_measure, max(0, viewport_W - 2 * gutter))
  x_start = (viewport_W - content_W) / 2
  place(child, x = x_start, w = content_W)
```

## Grounded References & Standards
- **Heydon Pickering & Andy Bell**, *Every Layout* — *The Center*.
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* — optimal single-column measure ($45$–$75\text{ ch}$, ideal $\approx 65\text{ ch}$).
- **W3C JLREQ** — Japanese line-length ergonomics ($\le 40\text{ CJK characters}$).
