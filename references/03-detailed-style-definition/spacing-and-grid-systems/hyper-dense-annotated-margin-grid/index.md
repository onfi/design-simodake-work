# Spacing & Grid: Hyper-Dense Annotated Margin Grid

`@references/03-detailed-style-definition/spacing-and-grid-systems/hyper-dense-annotated-margin-grid(core_ratio=0.58, margin_tracks=2, rule_w=1px)`

## Intent & Definition
A high-density editorial and technical specification grid pairing a central primary content column with flanking narrow marginalia rails dedicated to cross-references, coordinate tags, footnotes, and micro-telemetry. Hairline dividers and strict micro-spacing ($4\text{ px}$–$8\text{ px}$) maximize information per viewport without visual collision.

## Parameters

| Parameter | Symbol | Default / Range | Role |
| :--- | :--- | :--- | :--- |
| **Primary Core Fraction** | $f_{\text{core}}$ | $0.52 - 0.64$ | Share of usable width assigned to main prose/media |
| **Margin Rail Count** | $M_r$ | $1$ or $2$ (left/right) | Flanking annotation and index tracks |
| **Hairline Rule Width** | $t_{\text{rule}}$ | $1\text{ px}$ | Crisp structural separation between core and rails |
| **Micro-Gutter** | $G_{\text{micro}}$ | $8\text{ px} - 12\text{ px}$ | Tight horizontal clearance around hairline rules |

## Formula & Procedural Algorithm

For container width $W$, outer padding $P$, and $M_r \in \{1, 2\}$ margin rails with rule thickness $t_{\text{rule}}$:
$$W_{\text{core}} = f_{\text{core}} \cdot \left(W - 2P - 2 M_r G_{\text{micro}} - M_r t_{\text{rule}}\right)$$
$$W_{\text{rail}} = \frac{(1 - f_{\text{core}}) \cdot \left(W - 2P - 2 M_r G_{\text{micro}} - M_r t_{\text{rule}}\right)}{M_r}$$

```text
function compute_annotated_margin_grid(total_w, outer_pad, core_ratio, rail_count, micro_gap, rule_w):
  net_w = total_w - (2 * outer_pad) - (2 * rail_count * micro_gap) - (rail_count * rule_w)
  core_w = net_w * core_ratio
  rail_w = (net_w - core_w) / rail_count
  assert rail_w >= 96  # Minimum legible width for micro-annotations
  return { core_w: round(core_w), rail_w: round(rail_w), gap: micro_gap, rule_w: rule_w }
```

## Grounded References & Standards
- **Archival Marginalia & Technical Catalogs**: Dual-rail side-note architectures linking primary body copy to synchronized coordinate annotations.
- **High-Density Micro-Typography**: $4\text{ px}$–$8\text{ px}$ internal spacing discipline with $1\text{ px}$ structural hairlines.
