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
$$W_{\text{plate}} = r_{\text{plate}} \cdot W_{\text{inner}}, \quad W_{\text{meta}} = W_{\text{inner}} - W_{\text{plate}} - g, \quad t_k = k \cdot \Delta_{\text{ruler}}, \quad k \in \left\{0, \dots, \left\lfloor \frac{L_{\text{edge}}}{\Delta_{\text{ruler}}} \right\rfloor\right\}$$

```text
function layout_specimen_dossier(W, H, plate_ratio, ruler_step_px, meta_cols, margin=24, gap=16):
  W_in = W - 2 * margin
  H_in = H - 2 * margin
  plate_w = plate_ratio * W_in
  plate = rect(margin, margin, plate_w, H_in)
  ticks = [k * ruler_step_px for k in range(floor(plate_w / ruler_step_px) + 1)]
  meta_x = margin + plate_w + gap
  meta_w = W_in - plate_w - gap
  col_w = meta_w / meta_cols
  dossier_grid = [rect(meta_x + c * col_w, margin, col_w, H_in) for c in range(meta_cols)]
  return (plate, ticks, dossier_grid)
```

## Grounded References & Standards
- **Natural-History Plate & Archival Dossier Conventions**, paired specimen illustration, calibrated scale bars, and tabular taxonomy cells.
- **ISO 216 / Tabular Hairline Grid**, structured compartment rules for reproducible scientific documentation.
