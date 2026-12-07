# Switcher

`@references/00-layout-primitives/switcher(threshold=48rem, limit=4, gap=1.5rem)`

## Intent & Definition
Flips a group of $N$ equal-priority items directly between a single horizontal row and a vertical stack at container threshold $W_{\text{thresh}}$ without intermediate multi-row wrapping or media queries. Use `Switcher` for feature comparisons, 2–4 step flows, or equal-weight cards. Do not use `Switcher` for $>4$ items (use `@references/00-layout-primitives/grid`).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `threshold` | length (`rem` / `px`) | `30rem`–`64rem` | `48rem` | Container width below which items flip to a vertical stack |
| `limit` | integer | `2`–`5` | `4` | Maximum item count allowed in horizontal row mode |
| `gap` | length (`rem` / `px`) | $\ge 0$ | `1.5rem` | Uniform spacing between items in both axes |

## Formula & Procedural Algorithm
Equal item width in horizontal mode ($W_{\text{container}} \ge W_{\text{thresh}}$ and $N \le \text{limit}$):
$$W_{\text{item}} = \frac{W_{\text{container}} - g \cdot (N - 1)}{N}$$

```text
function layout_switcher(container_W, threshold_W, limit, items, gap):
  if container_W >= threshold_W and len(items) <= limit:
    w_item = (container_W - gap * (len(items) - 1)) / len(items)
    for i, item in enumerate(items):
      place(item, x = i * (w_item + gap), y = 0, w = w_item)
  else:
    layout_stack(items, gap, x0 = 0, y0 = 0)
```

## Grounded References & Standards
- **Heydon Pickering & Andy Bell**, *Every Layout* — *The Switcher* (Holy Albatross threshold-driven axis flip).
