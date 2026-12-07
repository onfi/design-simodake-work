# Layout: Theatrical Broadsheet Dense Bill

`@references/04-page-and-asset-production/layouts/theatrical-broadsheet-dense-bill(tier_count=8, rule_density=0.55, type_contrast=5.5)`

## Intent & Definition
High-density letterpress-inspired broadsheet packing stacked horizontal banners, mixed-width condensed and slab-serif display tiers, ornamental dividers, and multi-column billing tables into a single edge-to-edge vertical sheet.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `tier_count` | integer | $5\text{–}12$ | `8` | Number of stacked horizontal billing bands across the sheet |
| `rule_density` | ratio | $0.30\text{–}0.80$ | `0.55` | Proportion of tier boundaries separated by heavy or double hairline rules |
| `type_contrast` | ratio | $3.0\text{–}8.0$ | `5.5` | Scale ratio between the headline display tier and fine-print billing rows |

## Formula & Procedural Algorithm
$$h_i = H_{\text{inner}} \cdot \frac{w_i / \sqrt{m_i}}{\sum_{j=1}^{N} w_j / \sqrt{m_j}}, \quad S_{\text{tier},i} = \text{clamp}\!\left(S_{\min},\; \frac{W_{\text{inner}}}{c_i \cdot k_{\text{glyph}}},\; S_{\max}\right)$$

```text
function layout_theatrical_broadsheet(W, H, tiers, rule_density, type_contrast):
  y = margin_y
  H_inner = H - 2 * margin_y
  total_weight = sum(t.weight / sqrt(t.lines) for t in tiers)
  bands = []
  for t in tiers:
    band_h = H_inner * ((t.weight / sqrt(t.lines)) / total_weight)
    bands.append(horizontal_band(x=margin_x, y=y, w=W - 2 * margin_x, h=band_h, rule=t.has_rule))
    y += band_h
  return bands
```

## Grounded References & Standards
- **Broadsheet Playbill & Letterpress Hierarchy**, edge-to-edge horizontal justification using mixed-width display wood-type proportions.
- **Typographic Scale Compression**, inverse line-count weighting for maximal ink-to-paper information density.
