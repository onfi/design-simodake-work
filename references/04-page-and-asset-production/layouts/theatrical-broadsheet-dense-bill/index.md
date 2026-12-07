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
On the normalized unit canvas $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH)$) with normalized margins $m_u = m_x / W$, $m_v = m_y / H$, the inner broadsheet $R_{\text{inner}} = [m_u, 1 - m_u] \times [m_v, 1 - m_v] \subset \Omega$ ($w_{\text{in}} = 1 - 2m_u$, $h_{\text{in}} = 1 - 2m_v$) partitions vertically into $N$ edge-to-edge bands $R_{\text{inner}} = \bigsqcup_{i=1}^{N} R_i$:
$$R_i = [m_u,\; 1 - m_u] \times [y_{i-1},\; y_i], \quad h_i = y_i - y_{i-1} = h_{\text{in}} \cdot \frac{w_i / \sqrt{m_i}}{\sum_{j=1}^{N} w_j / \sqrt{m_j}}, \quad \mu(R_i) = w_{\text{in}} h_i$$
with display type scale per tier clamped to $S_{\text{tier},i} = \text{clamp}\!\left(S_{\min},\; \frac{w_{\text{in}} W}{c_i \cdot k_{\text{glyph}}},\; S_{\max}\right)$.

```text
function layout_theatrical_broadsheet(W, H, tiers, rule_density, type_contrast, mx=16, my=16):
  m_u, m_v = mx / W, my / H
  w_in, h_in = 1.0 - 2.0 * m_u, 1.0 - 2.0 * m_v
  y = m_v
  total_weight = sum(t.weight / sqrt(t.lines) for t in tiers)
  bands = []
  for t in tiers:
    h_i = h_in * ((t.weight / sqrt(t.lines)) / total_weight)
    R_i = rect(m_u, y, w_in, h_i)               # normalized in Omega = [0, 1]^2
    bands.append((R_i, scale(R_i, W, H), t.has_rule))
    y += h_i
  return bands
```

## Grounded References & Standards
- **Broadsheet Playbill & Letterpress Hierarchy**, edge-to-edge horizontal justification using mixed-width display wood-type proportions.
- **Typographic Scale Compression**, inverse line-count weighting for maximal ink-to-paper information density.
