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
On the normalized unit canvas $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH)$) with normalized margins $m_u = m / W$, $m_v = m / H$ and gutter $g_u = g / W$, the inner frame $R_{\text{inner}} = [m_u, 1 - m_u] \times [m_v, 1 - m_v] \subset \Omega$ has width $w_{\text{in}} = 1 - 2m_u$ and height $h_{\text{in}} = 1 - 2m_v$. It partitions into the specimen plate $R_{\text{plate}}$ and $C_{\text{meta}}$ taxonomy columns $R_{\text{col},c}$:
$$R_{\text{plate}} = [m_u,\; m_u + w_p] \times [m_v,\; 1 - m_v], \quad w_p = r_{\text{plate}} \cdot w_{\text{in}}, \quad \mu(R_{\text{plate}}) = w_p h_{\text{in}}$$
$$R_{\text{col},c} = [x_c,\; x_c + w_c] \times [m_v,\; 1 - m_v], \quad w_c = \frac{w_{\text{in}} - w_p - g_u}{C_{\text{meta}}}, \quad x_c = m_u + w_p + g_u + c \cdot w_c, \quad \mu(R_{\text{col},c}) = w_c h_{\text{in}}$$
Perimeter scale ticks sit at normalized coordinates $u_k = m_u + k \Delta u$ for $\Delta u = \text{ruler\_step\_px} / W$ and $k \in \{0, \dots, \lfloor w_p / \Delta u \rfloor\}$.

```text
function layout_specimen_dossier(W, H, plate_ratio, ruler_step_px, meta_cols, margin=24, gap=16):
  m_u, m_v, g_u = margin / W, margin / H, gap / W
  w_in, h_in = 1.0 - 2.0 * m_u, 1.0 - 2.0 * m_v
  w_p = plate_ratio * w_in
  R_plate = rect(m_u, m_v, w_p, h_in)
  du = ruler_step_px / W
  ticks = [m_u + k * du for k in range(floor(w_p / du) + 1)]
  w_c = (w_in - w_p - g_u) / meta_cols
  dossier_cols = [rect(m_u + w_p + g_u + c * w_c, m_v, w_c, h_in) for c in range(meta_cols)]
  return (scale(R_plate, W, H), [u * W for u in ticks], [scale(R, W, H) for R in dossier_cols])
```

## Grounded References & Standards
- **Natural-History Plate & Archival Dossier Conventions**, paired specimen illustration, calibrated scale bars, and tabular taxonomy cells.
- **ISO 216 / Tabular Hairline Grid**, structured compartment rules for reproducible scientific documentation.
