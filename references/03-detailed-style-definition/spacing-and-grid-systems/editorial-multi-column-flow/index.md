# Spacing & Grid: Editorial Multi-Column Flow

`@references/03-detailed-style-definition/spacing-and-grid-systems/editorial-multi-column-flow(...)`

## Intent & Definition
A continuous text-flowing architecture that partitions long-form prose into parallel vertical columns of optimal reading measure ($45\text{ ch} - 65\text{ ch}$), separated by balanced column gaps and optional hairline rules. It prevents excessively wide lines on large displays while enabling magazine-style scannability, pull-quote interruptions, and balanced column-end heights.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Optimal Column Measure** | $W_{\text{col}}$ | $45\text{ ch} - 65\text{ ch}$ ($\approx 280\text{ px} - 360\text{ px}$) | Prevents eye-fatigue from long horizontal sweeps |
| **Column Gap** | $G_{\text{col}}$ | $24\text{ px} - 40\text{ px}$ | Clear separation so eyes do not jump across columns |
| **Column Count** | $N_{\text{col}}$ | $2 - 3$ (desktop), $1$ (mobile) | Adaptive number of parallel text streams |
| **Orphan / Widow Minimum** | $L_{\min}$ | $2 - 3$ lines | Prevents isolated single lines at column boundaries |

## Formula & Procedural Algorithm

Maximum column count $N_{\text{col}}$ fitting within container width $W$ given minimum column width $W_{\min}$ and gap $G_{\text{col}}$:
$$N_{\text{col}} = \max\left(1,\ \left\lfloor \frac{W + G_{\text{col}}}{W_{\min} + G_{\text{col}}} \right\rfloor\right)$$

```text
function compute_editorial_columns(container_w, min_col_w, gap, max_cols):
  raw_cols = floor((container_w + gap) / (min_col_w + gap))
  cols = clamp(raw_cols, 1, max_cols)
  actual_col_w = (container_w - (cols - 1) * gap) / cols
  return { cols: cols, col_w: actual_col_w, gap: gap }
```

## Grounded References & Standards
- **Print & Magazine Typography**: Multi-column prose flow with controlled measure and column-rule separation.
- **Readability Ergonomics**: Optimal character-per-line bounds ($45 - 65\text{ ch}$) for sustained reading.
