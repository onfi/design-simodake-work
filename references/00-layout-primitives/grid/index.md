# Grid

`@references/00-layout-primitives/grid(min_item_w=260px, gap=1.5rem)`

## Intent & Definition
Automatically packs equal-width items into as many columns $C$ as fit inside `container_W` without horizontal overflow, wrapping remaining items onto subsequent rows. Use `Grid` for card catalogs, feature grids, and galleries. Do not use `Grid` for variable-width inline tags (use `@references/00-layout-primitives/cluster`).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `min_item_w` | length (`px` / `rem`) | `150px`–`400px` | `260px` | Minimum column width before wrapping |
| `gap` | length (`rem` / `px`) | $\ge 0$ (`8px`–`32px`) | `1.5rem` | Uniform row and column gutter |

## Formula & Procedural Algorithm
Column count $C$ and cell width $W_{\text{cell}}$ (clamped via $\min(100\%, W_{\min})$ to prevent narrow-viewport blowout):
$$C = \max\left(1,\ \left\lfloor \frac{W_{\text{container}} + g}{W_{\min} + g} \right\rfloor\right), \quad W_{\text{cell}} = \frac{W_{\text{container}} - (C - 1)g}{C}$$

```text
function layout_intrinsic_grid(items, container_W, w_min, gap):
  cols = max(1, floor((container_W + gap) / (w_min + gap)))
  cell_w = (container_W - (cols - 1) * gap) / cols
  for i, item in enumerate(items):
    col = i % cols; row = floor(i / cols)
    place(item, x = col * (cell_w + gap), y = row * (item.height + gap), w = cell_w)
```

## Grounded References & Standards
- **Heydon Pickering & Andy Bell**, *Every Layout* — *The Grid* (`repeat(auto-fit, minmax(min(100%, W_min), 1fr))`).
- **Jen Simmons**, *Intrinsic Web Design* (intrinsic track sizing).
