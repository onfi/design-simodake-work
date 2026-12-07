# Layout: Typophoto Asymmetric Spread

`@references/04-page-and-asset-production/layouts/typophoto-asymmetric-spread(gutter_px=40px, photo_share=0.55, rule_weight=6px)`

## Intent & Definition
Dual-page editorial spread fusing high-contrast photographic plates with bold typographic rules, reversed-out bars, and asymmetric column jumps across the central gutter to create unified optical-textual communication.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `gutter_px` | length | $24\text{–}64\text{px}$ | `40px` | Central binding gutter separating left and right spread pages |
| `photo_share` | ratio | $0.35\text{–}0.70$ | `0.55` | Fraction of total spread area allocated to photographic plates |
| `rule_weight` | length | $2\text{–}12\text{px}$ | `6px` | Stroke thickness of structural typographic bars and dividers |

## Formula & Procedural Algorithm
On the normalized spread canvas $\Omega = [0, 1]^2$ (mapped to physical spread $W_{\text{spread}} = 2 W_{\text{page}} + g$ via $(X, Y) = (u W_{\text{spread}}, v H)$), let $p = W_{\text{page}} / W_{\text{spread}}$, gutter $g_u = g / W_{\text{spread}}$, and rule thickness $t_v = \text{rule\_weight} / H$. Apply the 3-stage pipeline:
1. **Stage 1 — Canvas Partition (`@references/00-aesthetics/canvas-partition-hierarchy`)**: Orthogonal cuts $\Gamma_{\text{ortho}}$ ($u = 1 - r_{\text{photo}}$, $v = 0.14$, $v = 0.78$) slice $\Omega$ boundary-to-boundary into dominant photographic plate $F_{\text{main}} = R_{\text{photo}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$, default `photo_share=0.55`) and $k \in [2, 5]$ editorial copy/bar/folio faces:
   $$R_{\text{photo}} = [1 - r_{\text{photo}},\; 1] \times [0, 0.78], \quad R_{\text{bar}} = [0.08 p,\; 1.25 p + g_u] \times [0.14,\; 0.14 + t_v], \quad R_{\text{copy}} = [0.08 p,\; 1 - r_{\text{photo}} - 0.04 p] \times [0.24, 0.92]$$
   Web scroll-overlap ($25\%$) seam continuity holds: $\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$ along the vertical plate cut $u = 1 - r_{\text{photo}}$.
2. **Stage 2 — Face Capacity (`@references/00-aesthetics/face-capacity-and-content-packing`)**: For $R_{\text{photo}}$, $R_{\text{copy}}$, and $R_{\text{bar}}$, `compute_face_capacity(F_i, W_spread, H)` computes $R_{\text{in}}(F_i) \subset F_i^{\text{safe}}$ and bounds copy to `"Paragraph+CTA"` and bar labels to `"Compact-Label+CTA"` / `"Micro-Badge"`.
3. **Stage 3 — $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$ Coupling (`@references/00-aesthetics/geometry-typography-coupling`)**: Structural bars $R_{\text{bar}}$ and gutter rules belong to $\mathcal{G}$, halftone/photographic plates clip to $R_{\text{photo}}$ in $\mathcal{P}$, and unboxed editorial typography $T_j \in \mathcal{T}$ ($\operatorname{fill} = \emptyset$, $\operatorname{border} = \emptyset$) uses `mode=horizontal` ($0^\circ$) with APCA $|L^c| \ge 75$.

```text
function layout_typophoto_spread(W_page, H, gutter_px, photo_share, rule_weight, prev_exit_cuts=[]):
  W_spread = 2.0 * W_page + gutter_px
  part = slice_canvas_like_cake(W_spread, H, cut_generator=ortho_cuts, main_share=clamp(photo_share, 0.45, 0.72), k=3, prev_exit_cuts=prev_exit_cuts)
  p, g_u, t_v = W_page / W_spread, gutter_px / W_spread, rule_weight / H
  R_photo = rect(1.0 - photo_share, 0.0, photo_share, 0.78)
  R_bar   = rect(0.08 * p, 0.14, 1.17 * p + g_u, t_v)
  R_copy  = rect(0.08 * p, 0.24, 1.0 - photo_share - 0.12 * p, 0.68)
  caps = { f: compute_face_capacity(f, W_spread, H) for f in [R_photo, R_bar, R_copy] }
  T_copy = couple_naked_typography(R_copy, editorial_text, mode="horizontal", d0=0.018, tau_deg=0.0)
  return { part: part, photo: scale(R_photo, W_spread, H), bar: scale(R_bar, W_spread, H), copy: scale(R_copy, W_spread, H), capacities: caps, T: T_copy }
```

## Grounded References & Standards
- **Typophoto Editorial Synthesis**, integration of halftone/photographic plates and structural sans-serif typography across dual-page spreads.
- **ISO 216**, proportional spread geometry and binding-gutter clearance standards.
