# Layout: Specimen Observation Dossier

`@references/04-page-and-asset-production/layouts/specimen-observation-dossier-layout(plate_ratio=0.58, ruler_step_px=24px, meta_cols=3)`

## Intent & Definition
Scientific field-dossier and archival plate layout pairing an oversized numbered specimen illustration with structured taxonomy fields, scale bars, measurement ticks, and monospaced observation notes inside hairline ruled compartments.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate_ratio` | ratio | $0.45\text{–}0.70$ | `0.58` | Share of inner canvas width or height allocated to the primary specimen plate |
| `ruler_step_px` | length | $16\text{–}40\text{px}$ | `24px` | Interval between calibrated measurement ticks along the plate perimeter |
| `meta_cols` | integer | $2\text{–}4$ | `3` | Number of tabular taxonomy and observation columns in the metadata matrix |

## Formula & Procedural Algorithm
On the normalized unit canvas $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH)$) with normalized margins $m_u = m / W$, $m_v = m / H$ and gutter $g_u = g / W$, apply the 3-stage pipeline:
1. **Stage 1 — Canvas Partition (`@references/00-aesthetics/canvas-partition-hierarchy`)**: Orthogonal cuts $\Gamma_{\text{ortho}}$ slice $\Omega$ boundary-to-boundary into the primary specimen plate $F_{\text{main}} = R_{\text{plate}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$, default `plate_ratio=0.58`) and $k \in [2, 5]$ taxonomy/observation faces $\{R_{\text{col},c}\}$ inside $R_{\text{inner}} = [m_u, 1 - m_u] \times [m_v, 1 - m_v]$ ($w_{\text{in}} = 1 - 2m_u$, $h_{\text{in}} = 1 - 2m_v$):
   $$F_{\text{main}} = [m_u,\; m_u + w_p] \times [m_v,\; 1 - m_v], \quad w_p = r_{\text{plate}} \cdot w_{\text{in}}, \quad R_{\text{col},c} = [x_c,\; x_c + w_c] \times [m_v,\; 1 - m_v]$$
   where $w_c = \frac{w_{\text{in}} - w_p - g_u}{C_{\text{meta}}}$, $x_c = m_u + w_p + g_u + c \cdot w_c$, and perimeter scale ticks sit at $u_k = m_u + k \Delta u$ ($\Delta u = \text{ruler\_step\_px} / W$). Web scroll-overlap ($25\%$) seam continuity holds: $\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$ along the plate/column vertical cuts.
2. **Stage 2 — Face Capacity (`@references/00-aesthetics/face-capacity-and-content-packing`)**: For each dossier face $F_i \in \{F_{\text{main}}, R_{\text{col},0}, \dots\}$, `compute_face_capacity(F_i, W, H)` derives $R_{\text{in}}(F_i) \subset F_i^{\text{safe}}$ and enforces `"Paragraph+CTA"` / `"Compact-Label+CTA"` / `"Micro-Badge"` bounds for taxonomy rows.
3. **Stage 3 — $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$ Coupling (`@references/00-aesthetics/geometry-typography-coupling`)**: Hairline compartment rules and ruler ticks belong to $\mathcal{G}$, specimen illustration/photography clips to $F_{\text{main}}$ in $\mathcal{P}$, and unboxed taxonomy/observation typography $T_j \in \mathcal{T}$ ($\operatorname{fill} = \emptyset$, $\operatorname{border} = \emptyset$) uses `mode=horizontal` ($0^\circ$) with APCA $|L^c| \ge 75$.

```text
function layout_specimen_dossier(W, H, plate_ratio, ruler_step_px, meta_cols, margin=24, gap=16, prev_exit_cuts=[]):
  part = slice_canvas_like_cake(W, H, cut_generator=ortho_cuts, main_share=clamp(plate_ratio, 0.45, 0.72), k=clamp(meta_cols, 2, 5), prev_exit_cuts=prev_exit_cuts)
  m_u, m_v, g_u = margin / W, margin / H, gap / W
  w_in, h_in = 1.0 - 2.0 * m_u, 1.0 - 2.0 * m_v
  w_p = plate_ratio * w_in
  R_plate = rect(m_u, m_v, w_p, h_in)
  du = ruler_step_px / W
  ticks = [m_u + k * du for k in range(floor(w_p / du) + 1)]
  w_c = (w_in - w_p - g_u) / meta_cols
  dossier_cols = [rect(m_u + w_p + g_u + c * w_c, m_v, w_c, h_in) for c in range(meta_cols)]
  caps = { f: compute_face_capacity(f, W, H) for f in [R_plate] + dossier_cols }
  T_meta = [couple_naked_typography(col, tax_notes, mode="horizontal", d0=0.018, tau_deg=0.0) for col in dossier_cols]
  return { part: part, plate: scale(R_plate, W, H), ticks: [u * W for u in ticks], cols: [scale(R, W, H) for R in dossier_cols], capacities: caps, T: T_meta }
```

## Grounded References & Standards
- **Natural-History Plate & Archival Dossier Conventions**, paired specimen illustration, calibrated scale bars, and tabular taxonomy cells.
- **ISO 216 / Tabular Hairline Grid**, structured compartment rules for reproducible scientific documentation.
