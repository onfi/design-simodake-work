# Cluster

`@references/00-layout-primitives/cluster(gap=0.75rem, justify=flex-start, align=center)`

## Intent & Definition
Arranges variable-width inline items (navigation links, tag chips, action button groups) horizontally with uniform gap $g$, wrapping naturally onto new lines when container width $W$ is exceeded. Use `Cluster` for heterogeneous inline collections. Do not use `Cluster` for equal-width card grids (use `@references/00-layout-primitives/grid`).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `gap` | length (`rem` / `px`) | $\ge 0$ (`4px`–`32px`) | `0.75rem` | Uniform horizontal and vertical wrap gap between items |
| `justify` | enum | `flex-start \| center \| space-between \| flex-end` | `flex-start` | Main-axis distribution of items per wrapped row |
| `align` | enum | `center \| flex-start \| baseline` | `center` | Cross-axis alignment within each row |

## Formula & Procedural Algorithm
Row-wrapping invariant for item $i$ with width $w_i$ at cursor $x$:
$$\text{wrap}(i) \iff x > 0 \land x + w_i > W_{\text{container}}$$

```text
function layout_cluster(items, container_W, gap):
  x = 0; y = 0; row_h = 0
  for item in items:
    if x > 0 and x + item.width > container_W:
      x = 0; y += row_h + gap; row_h = 0
    place(item, x = x, y = y)
    x += item.width + gap
    row_h = max(row_h, item.height)
```

## Grounded References & Standards
- **Heydon Pickering & Andy Bell**, *Every Layout* — *The Cluster* (intrinsic wrapping row).
- **W3C CSS Flexible Box Layout Module Level 1** — `flex-wrap: wrap` with `gap`.
