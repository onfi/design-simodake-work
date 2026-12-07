# Style Deep-Dive: Archival Specimen Observation

`@references/02-rough-visual-competition/styles/archival-specimen-observation(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.34, Radius: 0px, Border: 1px hairline, Shadow: 0px, Chroma: 0.06, TypeRatio: 1.200, Media: 0.45, Motion: 0.05)`
- Forensic and natural-history specimen dossier aesthetic pairing oxidized sepia paper patina, calibrated measurement ticks, tabular taxonomy metadata, and numbered plate framing.
- **Recommended Phase 3/4 Companions**: `@references/04-page-and-asset-production/layouts/specimen-observation-dossier-layout`, `@references/03-detailed-style-definition/surfaces-and-elevation/oxidized-sepia-weathered-patina`, `@references/03-detailed-style-definition/typography/micro-label-and-overline-metadata`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum luminance contrast for specimen labels on aged stock |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (archival plates favor `0px`) |

## Formula & Procedural Algorithm
Calibrated specimen plate aspect ratio $R_{\text{plate}}$ with millimeter-equivalent scale ticks $\Delta s$:
$$N_{\text{ticks}} = \left\lfloor \frac{W_{\text{plate}}}{\Delta s} \right\rfloor, \quad L_{\text{patina}}(x, y) = L_0 - \delta_{\text{foxing}} \cdot N_{\text{edge}}(x, y)$$

```text
function render_specimen_dossier(plate_img, specimen_id, scale_mm = 10):
  apply_sepia_patina(base = oklch(0.89, 0.04, 78), edge_darken = 0.06)
  draw_hairline_frame(padding = 24, stroke = 1)
  draw_scale_ticks(axis = "bottom", interval_px = scale_mm * 3.78)
  mount_specimen_plate(plate_img, center = true)
  render_micro_metadata(id = specimen_id, font = "tabular-nums", tracking = "0.08em")
```

## Grounded References & Standards
- **Natural History & Archival Plate Cataloguing**, *Standardized Scale Bars & Specimen Taxonomy*.
- **Archival Paper Conservation**, *Modeling Oxidized Cellulose Tone & Foxing Gradients*.
