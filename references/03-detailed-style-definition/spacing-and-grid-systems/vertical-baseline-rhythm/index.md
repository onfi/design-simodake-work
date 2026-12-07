# Spacing & Grid: Vertical Baseline Rhythm

`@references/03-detailed-style-definition/spacing-and-grid-systems/vertical-baseline-rhythm(...)`

## Intent & Definition
A vertical synchronization discipline in which all line-heights, paragraph margins, heading offsets, and block heights are quantized to integer multiples of a single vertical baseline unit ($u_{\text{base}}$). When adjacent columns of differing type sizes share a common baseline grid, their text lines align horizontally across the page, establishing visual order and effortless eye tracking.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Baseline Unit** | $u_{\text{base}}$ | $4\text{ px}$ or $8\text{ px}$ | Fundamental vertical grid increment |
| **Body Line-Height** | $L_{\text{body}}$ | $24\text{ px}$ ($3 \times 8\text{ px}$ or $6 \times 4\text{ px}$) | Primary vertical reading cadence |
| **Heading Line-Height** | $L_{\text{head}}$ | $32\text{ px}, 40\text{ px}, 48\text{ px}$ | Snapped to integer multiples of $u_{\text{base}}$ |
| **Block Vertical Margin** | $M_v$ | $k \cdot u_{\text{base}},\ k \in \mathbb{Z}^+$ | Preserves baseline phase after every block |

## Formula & Procedural Algorithm

Snapping any raw vertical dimension $h$ to the nearest baseline multiple:
$$h_{\text{aligned}} = \left\lceil \frac{h}{u_{\text{base}}} \right\rceil \cdot u_{\text{base}}$$

```text
function snap_to_baseline(raw_height, baseline_unit):
  multiples = ceil(raw_height / baseline_unit)
  return multiples * baseline_unit
```

## Grounded References & Standards
- **Classical Baseline Grids**: Traditional typographic leading and cross-column baseline synchronization.
- **Vertical Rhythm Quantization**: Integer-multiple vertical spacing for multi-scale typography.
