# Stack

`@references/00-layout-primitives/stack(gap=1.5rem, recursive=false)`

## Intent & Definition
Injects a uniform vertical rhythm gap $g$ *strictly between* adjacent block siblings without margin collapse or trailing-edge margin leaks. Use `Stack` whenever vertical flow spacing belongs to the parent relationship rather than individual child components. Do not use `Stack` for horizontal wrapping groups (use `@references/00-layout-primitives/cluster`) or 2D matrices (use `@references/00-layout-primitives/grid`).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `gap` | length (`rem` / `px`) | $\ge 0$ (`4px`–`64px`) | `1.5rem` | Uniform vertical space between adjacent siblings |
| `recursive` | boolean | `true \| false` | `false` | Whether nested descendants inherit the same vertical gap |
| `split_after` | integer / none | $\ge 1$ or `none` | `none` | Optional index after which remaining siblings are pushed to the bottom |

## Formula & Procedural Algorithm
Total stack height for $n \ge 1$ children with heights $h_1, \dots, h_n$:
$$H_{\text{stack}} = \sum_{i=1}^{n} h_i + (n - 1) \cdot g, \quad p_{\text{container}} \ge g_{\text{intra}}$$

```text
function layout_stack(children, gap, x0, y0):
  y = y0
  for i, child in enumerate(children):
    place(child, x = x0, y = y)
    if i < len(children) - 1:
      y = y + child.height + gap
  return y - y0
```

## Grounded References & Standards
- **Heydon Pickering & Andy Bell**, *Every Layout* — *The Stack* (lobotomized owl `* + *` sibling-only spacing axiom).
- **W3C CSS Box Alignment Module Level 3** — `row-gap` / `gap` non-collapsing inter-item spacing.
