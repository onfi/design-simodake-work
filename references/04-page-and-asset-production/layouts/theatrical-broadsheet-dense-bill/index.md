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
On the normalized unit canvas $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH)$) with normalized margins $m_u = m_x / W$, $m_v = m_y / H$, apply the 3-stage pipeline:
1. **Stage 1 — Canvas Partition (`@references/00-aesthetics/canvas-partition-hierarchy`)**: Orthogonal horizontal cuts $\Gamma_{\text{ortho}}$ ($v = y_i$) slice the inner broadsheet $R_{\text{inner}} = [m_u, 1 - m_u] \times [m_v, 1 - m_v]$ ($w_{\text{in}} = 1 - 2m_u$, $h_{\text{in}} = 1 - 2m_v$) boundary-to-boundary into dominant headline/billing zone $F_{\text{main}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$ when primary tiers are grouped) and $N$ stacked bands $R_i = [m_u, 1 - m_u] \times [y_{i-1}, y_i]$ ($k \in [2, 5]$ macro zones):
   $$h_i = y_i - y_{i-1} = h_{\text{in}} \cdot \frac{w_i / \sqrt{m_i}}{\sum_{j=1}^{N} w_j / \sqrt{m_j}}, \qquad S_{\text{tier},i} = \text{clamp}\!\left(S_{\min},\; \frac{w_{\text{in}} W}{c_i \cdot k_{\text{glyph}}},\; S_{\max}\right)$$
   Web scroll-overlap ($25\%$) seam continuity holds: $\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$ via clean full-width horizontal seam cuts $v = v_s$.
2. **Stage 2 — Face Capacity (`@references/00-aesthetics/face-capacity-and-content-packing`)**: For each horizontal band $R_i$, `compute_face_capacity(R_i, W, H)` computes $R_{\text{in}}(R_i) \subset R_i^{\text{safe}}$ and assigns `"Paragraph+CTA"`, `"Compact-Label+CTA"`, or `"Micro-Badge"` tiers so dense wood-type rows never overflow.
3. **Stage 3 — $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$ Coupling (`@references/00-aesthetics/geometry-typography-coupling`)**: Heavy/double hairline rules and ornamental borders reside in $\mathcal{G}$, optional engraving/plate cutouts clip to a band in $\mathcal{P}$, and unboxed display/billing typography $T_j \in \mathcal{T}$ ($\operatorname{fill} = \emptyset$, $\operatorname{border} = \emptyset$) uses `mode=horizontal` ($0^\circ$) with APCA $|L^c| \ge 75$.

```text
function layout_theatrical_broadsheet(W, H, tiers, rule_density, type_contrast, mx=16, my=16, prev_exit_cuts=[]):
  part = slice_canvas_like_cake(W, H, cut_generator=ortho_cuts, main_share=0.56, k=clamp(len(tiers) - 1, 2, 5), prev_exit_cuts=prev_exit_cuts)
  m_u, m_v = mx / W, my / H
  w_in, h_in = 1.0 - 2.0 * m_u, 1.0 - 2.0 * m_v
  y = m_v
  total_weight = sum(t.weight / sqrt(t.lines) for t in tiers)
  bands = []
  for t in tiers:
    h_i = h_in * ((t.weight / sqrt(t.lines)) / total_weight)
    R_i = rect(m_u, y, w_in, h_i)
    cap = compute_face_capacity(R_i, W, H)
    T_tier = couple_naked_typography(R_i, t.text, mode="horizontal", d0=0.018, tau_deg=0.0)
    bands.append({ rect: scale(R_i, W, H), has_rule: t.has_rule, capacity: cap, T: T_tier })
    y += h_i
  return { part: part, bands: bands }
```

## Grounded References & Standards
- **Broadsheet Playbill & Letterpress Hierarchy**, edge-to-edge horizontal justification using mixed-width display wood-type proportions.
- **Typographic Scale Compression**, inverse line-count weighting for maximal ink-to-paper information density.
