# Spacing & Grid: Specimen Index Callout Grid

`@references/03-detailed-style-definition/spacing-and-grid-systems/specimen-index-callout-grid(cols=4, cell_aspect=1.0, callout_h=40px)`

## Intent & Definition
A systematic catalog and type-specimen matrix that pairs uniform visual specimen cells with synchronized index codes (e.g., `01`, `A-04`) and dedicated callout caption bands or leader-line annotations. Ideal for glyph sheets, component inventories, archival plates, and hardware/material specimen boards requiring effortless cross-referencing.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Matrix Columns** | $C$ | $3 - 6$ | Horizontal specimen slots per row |
| **Specimen Aspect Ratio** | $A_s$ | $1.0$ ($1:1$ or $4:3$) | Uniform ratio of the visual specimen frame |
| **Callout Strip Height** | $H_{\text{cal}}$ | $32\text{ px} - 56\text{ px}$ | Dedicated caption/index metadata band per cell |
| **Cell Gutter** | $G$ | $16\text{ px} - 24\text{ px}$ | Uniform horizontal and vertical separation |

## Formula & Procedural Algorithm

Cell width $W_{\text{cell}}$, specimen frame height $H_{\text{spec}}$, and total row pitch $P_{\text{row}}$:
$$W_{\text{cell}} = \frac{W - 2M - (C - 1)G}{C}, \qquad H_{\text{spec}} = \frac{W_{\text{cell}}}{A_s}, \qquad P_{\text{row}} = H_{\text{spec}} + H_{\text{cal}} + G$$

```text
function compute_specimen_index_grid(container_w, margin, gutter, cols, aspect, callout_h, count):
  cell_w = (container_w - (2 * margin) - ((cols - 1) * gutter)) / cols
  spec_h = cell_w / aspect
  row_pitch = spec_h + callout_h + gutter
  items = []
  for idx in range(count):
    col = idx % cols
    row = idx // cols
    x = margin + col * (cell_w + gutter)
    y = margin + row * row_pitch
    items.append({
      index_code: format_index(idx + 1),
      specimen_box: { x: x, y: y, w: cell_w, h: spec_h },
      callout_box:  { x: x, y: y + spec_h, w: cell_w, h: callout_h }
    })
  return items
```

## Grounded References & Standards
- **Type-Specimen & Archival Plate Systems**: Uniform matrix framing with synchronized alphanumeric indexing.
- **Technical Diagram Callout Standards**: Dedicated metadata strips preventing caption overlap on specimen artwork.
