# Spacing & Grid: Square Jacket Band Partition Grid

`@references/03-detailed-style-definition/spacing-and-grid-systems/square-jacket-band-partition-grid(size=1024px, header_band=0.14, footer_band=0.12)`

## Intent & Definition
A 1:1 square-format containment grid partitioned into horizontal (or vertical) structural bands—typically a compact top header/catalog strip, a dominant central artwork or title zone, and a bottom metadata/spine strip. Engineered for square sleeves, social cards, and compact monograph covers where edge-to-edge band alignment establishes instant visual order.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Square Side Length** | $S$ | $600\text{ px} - 1440\text{ px}$ ($1:1$) | Equal width and height of the square canvas |
| **Header Band Ratio** | $b_{\text{top}}$ | $0.10 - 0.18$ | Top strip for series mark, index, or title bar |
| **Footer Band Ratio** | $b_{\text{bot}}$ | $0.10 - 0.16$ | Bottom strip for catalog metadata, credits, or barcode |
| **Band Rule / Gap** | $G_b$ | $2\text{ px} - 16\text{ px}$ | Divider thickness or gutter between adjacent bands |

## Formula & Procedural Algorithm

For square side $S$, outer inset $M$, and $N_b = 3$ horizontal bands separated by $2 G_b$:
$$H_{\text{usable}} = S - 2M - 2G_b$$
$$H_{\text{top}} = b_{\text{top}} H_{\text{usable}}, \qquad H_{\text{bot}} = b_{\text{bot}} H_{\text{usable}}, \qquad H_{\text{core}} = (1 - b_{\text{top}} - b_{\text{bot}}) H_{\text{usable}}$$

```text
function compute_square_jacket_bands(side_len, margin, band_gap, top_ratio, bot_ratio):
  usable_h = side_len - (2 * margin) - (2 * band_gap)
  usable_w = side_len - (2 * margin)
  h_top = round(usable_h * top_ratio)
  h_bot = round(usable_h * bot_ratio)
  h_core = usable_h - h_top - h_bot
  return {
    top_band:  { x: margin, y: margin, w: usable_w, h: h_top },
    core_zone: { x: margin, y: margin + h_top + band_gap, w: usable_w, h: h_core },
    bot_band:  { x: margin, y: margin + h_top + band_gap + h_core + band_gap, w: usable_w, h: h_bot }
  }
```

## Grounded References & Standards
- **Square-Format Sleeve & Packaging Architecture**: $1:1$ aspect-ratio modular band partitioning for physical and digital square artifacts.
- **Proportional Band-Strip Hierarchy**: Clear separation of catalog/index strips from the central focal field.
