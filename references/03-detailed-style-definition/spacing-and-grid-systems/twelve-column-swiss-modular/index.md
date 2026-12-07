# Spacing & Grid: 12-Column Swiss Modular Grid

`@references/03-detailed-style-definition/spacing-and-grid-systems/twelve-column-swiss-modular(...)`

## Intent & Definition
A symmetrical, mathematically divisible horizontal structure composed of 12 equal-width columns separated by fixed or fluid gutters and bounded by outer page margins. Because 12 is divisible by 2, 3, 4, and 6, the grid supports balanced multi-column editorial layouts, asymmetric splits (e.g., $8+4$, $7+5$), and responsive column-count reductions ($12 \to 8 \to 4$) across viewport breakpoints.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Column Count** | $N$ | $12$ (desktop), $8$ (tablet), $4$ (mobile) | Total horizontal structural divisions |
| **Gutter Width** | $G$ | $16\text{ px} - 32\text{ px}$ | Uniform separation between adjacent columns |
| **Outer Margin** | $M$ | $16\text{ px} - 64\text{ px}$ | Left and right breathing room at viewport edges |
| **Max Container Width** | $W_{\max}$ | $1140\text{ px} - 1440\text{ px}$ | Upper bound on total grid width |

## Formula & Procedural Algorithm

Single column width $W_c$ for a container of width $W$:
$$W_c = \frac{W - 2M - (N - 1)G}{N}$$

Span width $W_{\text{span}}(k)$ for an element occupying $k$ columns ($1 \le k \le N$):
$$W_{\text{span}}(k) = k \cdot W_c + (k - 1)G$$

```text
function compute_modular_grid(viewport_w, max_w, margin, gutter, cols):
  container_w = min(viewport_w, max_w)
  usable_w = container_w - (2 * margin) - ((cols - 1) * gutter)
  col_w = usable_w / cols
  return { container_w: container_w, col_w: col_w, gutter: gutter }
```

## Grounded References & Standards
- **International Typographic Style**: Mid-century Swiss modular grid systems for print and digital editorial architecture.
- **Responsive Breakpoint Divisibility**: Highly composite number $12$ enabling integer sub-grid partitioning.
