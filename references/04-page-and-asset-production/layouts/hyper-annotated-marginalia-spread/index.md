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
On the normalized canvas $\Omega = [0, 1]^2$ with $(X, Y) = (uW_{\text{page}}, vH)$ and $\tilde{g} = g / W_{\text{page}}$, let $w_{\text{core}} = p_{\text{core}} / 100$ and $w_{\text{tier}} = \frac{1 - w_{\text{core}} - (T + 1)\tilde{g}}{T}$. The central primary text and surrounding commentary rails occupy:
$$R_{\text{core}} = [2\tilde{g} + w_{\text{tier}},\, 2\tilde{g} + w_{\text{tier}} + w_{\text{core}}] \times [0.12, 0.80] \subset \Omega, \quad R_{\text{tier}, k} = [x_k,\, x_k + w_{\text{tier}}] \times [y_k,\, y_k + h_k] \subset \Omega$$
with $\mu(R_{\text{core}}) = 0.68\, w_{\text{core}}$ and monotonic vertical note packing $y_{\text{note}, i} = \max\bigl(y_{\text{ref}, i},\, y_{\text{note}, i-1} + h_{i-1} + \tilde{g}_{\min}\bigr)$.

```text
function layout_hyper_marginalia(W_page, H, core_width_pct, margin_tiers, note_scale, gap):
  w_core = core_width_pct / 100.0
  g_norm = gap / W_page
  w_tier = (1.0 - w_core - (margin_tiers + 1) * g_norm) / margin_tiers
  x_core = 2 * g_norm + w_tier
  R_core = omega_rect(x_core, x_core + w_core, 0.12, 0.80)
  R_tiers = partition_surrounding_rails(R_core, w_tier, margin_tiers, g_norm)
  return (R_core, R_tiers, note_scale)
```

## Grounded References & Standards
- **Critical Apparatus & Multi-Tier Marginalia**, concentric commentary framing for dense scholarly cross-referencing.
- **Collision-Free Vertical Anchor Packing**, monotonic $y$-offset resolution preventing overlapping margin notes.
