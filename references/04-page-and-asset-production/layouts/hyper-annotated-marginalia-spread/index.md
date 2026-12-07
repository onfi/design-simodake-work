# Layout: Hyper-Annotated Marginalia Spread

`@references/04-page-and-asset-production/layouts/hyper-annotated-marginalia-spread(core_width_pct=44, margin_tiers=3, note_scale=0.74)`

## Intent & Definition
Multi-tiered scholarly or critical-edition spread surrounding a compact central primary text with dense, cross-referenced outer, inner, and bottom commentary rails linked by callout indices and hairline leader rules.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `core_width_pct` | percent | $36\text{–}52$ | `44` | Percentage of page width dedicated to the central primary text block |
| `margin_tiers` | integer | $2\text{–}4$ | `3` | Number of distinct marginalia commentary tiers flanking the core text |
| `note_scale` | ratio | $0.65\text{–}0.85$ | `0.74` | Font-size ratio of marginalia annotations relative to primary body copy |

## Formula & Procedural Algorithm
$$W_{\text{core}} = \frac{p_{\text{core}}}{100} W_{\text{page}}, \quad W_{\text{tier}} = \frac{W_{\text{page}} - W_{\text{core}} - (T + 1) g}{T}, \quad y_{\text{note},i} = \max\bigl(y_{\text{ref},i},\; y_{\text{note},i-1} + h_{i-1} + g_{\min}\bigr)$$

```text
function layout_hyper_marginalia(W_page, H, core_width_pct, margin_tiers, note_scale, gap):
  W_core = (core_width_pct / 100.0) * W_page
  rem_w = W_page - W_core - (margin_tiers + 1) * gap
  tier_w = rem_w / margin_tiers
  core_box = rect(x=gap + tier_w + gap, y=0.12 * H, w=W_core, h=0.68 * H)
  tiers = partition_surrounding_rails(W_page, H, core_box, tier_w, margin_tiers, gap)
  return (core_box, tiers, note_scale)
```

## Grounded References & Standards
- **Critical Apparatus & Multi-Tier Marginalia**, concentric commentary framing for dense scholarly cross-referencing.
- **Collision-Free Vertical Anchor Packing**, monotonic $y$-offset resolution preventing overlapping margin notes.
