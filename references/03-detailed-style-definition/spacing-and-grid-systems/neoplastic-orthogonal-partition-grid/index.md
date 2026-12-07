# Spacing & Grid: Neoplastic Orthogonal Partition Grid

`@references/03-detailed-style-definition/spacing-and-grid-systems/neoplastic-orthogonal-partition-grid(rule_w=6px, depth=3, min_cell=96px)`

## Intent & Definition
A strict orthogonal composition system that recursively partitions a rectangular canvas along horizontal and vertical axes separated by bold, constant-weight structural rules. Every cell is an exact axis-aligned rectangle—zero curves, zero diagonals—balancing large neutral/negative-space fields against compact, high-weight accent blocks.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Structural Rule Weight** | $t_{\text{bar}}$ | $4\text{ px} - 12\text{ px}$ | Constant-thickness orthogonal divider bar |
| **Partition Depth** | $D$ | $2 - 4$ | Recursive subdivision levels |
| **Split Ratio** | $\rho$ | $[0.25, 0.75]$ | Asymmetric cut position along active axis |
| **Minimum Cell Dimension** | $S_{\min}$ | $64\text{ px} - 128\text{ px}$ | Lower bound preventing sliver cells |

## Formula & Procedural Algorithm

Recursive binary space partition of rectangle $(x, y, w, h)$ along axis $a \in \{H, V\}$ with rule thickness $t_{\text{bar}}$:
$$w_1 = \lfloor \rho \cdot (w - t_{\text{bar}}) \rfloor, \qquad w_2 = (w - t_{\text{bar}}) - w_1 \quad (\text{vertical split})$$
$$h_1 = \lfloor \rho \cdot (h - t_{\text{bar}}) \rfloor, \qquad h_2 = (h - t_{\text{bar}}) - h_1 \quad (\text{horizontal split})$$

```text
function partition_neoplastic(rect, depth, bar_w, min_size, ratios):
  if depth == 0 or (rect.w < 2 * min_size + bar_w and rect.h < 2 * min_size + bar_w):
    return [rect]
  axis = "V" if rect.w >= rect.h else "H"
  rho = ratios[depth % len(ratios)]
  if axis == "V" and rect.w >= 2 * min_size + bar_w:
    w1 = clamp(round((rect.w - bar_w) * rho), min_size, rect.w - bar_w - min_size)
    left = { x: rect.x, y: rect.y, w: w1, h: rect.h }
    right = { x: rect.x + w1 + bar_w, y: rect.y, w: rect.w - bar_w - w1, h: rect.h }
    return partition_neoplastic(left, depth - 1, bar_w, min_size, ratios) + partition_neoplastic(right, depth - 1, bar_w, min_size, ratios)
  elif rect.h >= 2 * min_size + bar_w:
    h1 = clamp(round((rect.h - bar_w) * rho), min_size, rect.h - bar_w - min_size)
    top = { x: rect.x, y: rect.y, w: rect.w, h: h1 }
    bot = { x: rect.x, y: rect.y + h1 + bar_w, w: rect.w, h: rect.h - bar_w - h1 }
    return partition_neoplastic(top, depth - 1, bar_w, min_size, ratios) + partition_neoplastic(bot, depth - 1, bar_w, min_size, ratios)
  return [rect]
```

## Grounded References & Standards
- **Neoplastic Orthogonal Abstraction**: Pure horizontal-vertical equilibrium with asymmetric area weights and uniform structural bars.
- **Binary Space Partitioning (BSP)**: Deterministic recursive rectangle subdivision guaranteeing non-overlapping containment.
