# Style Deep-Dive: Archival Specimen Observation

`@references/02-rough-visual-competition/styles/archival-specimen-observation(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.34, Radius: 0px, Border: 1px hairline, Shadow: 0px, Chroma: 0.06, TypeRatio: 1.200, Media: 0.45, Motion: 0.05)`
- Forensic and natural-history specimen dossier aesthetic pairing oxidized sepia paper patina with one centred specimen standing unclipped on open ground, a plate number in a top corner, and tabular taxonomy metadata on separate labels; a hairline plate frame and a calibrated tick scale along one side edge are optional additions rather than constants.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/micro-label-and-overline-metadata`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#c96a2b`, `sub=#3a648c`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum luminance contrast for specimen labels on aged stock |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (archival plates favor `0px`) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `nest`, or no cut: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=nest, partition_mode=undivided)`. In seven measured works, four have no dividing cut at all (`invisible`): the figures stand on one open ground. Three place closed rectangles inside the sheet: one drawn hairline frame around the image (`visible rule`) and, in two, paper labels lying on the sheet. A separate narrow strip with a ticked scale runs along a side edge in two of seven; no work puts a scale along the bottom. A plate number sits in a top corner in three of seven. Compartments and label positions via `@references/04-page-and-asset-production/layouts/specimen-observation-dossier-layout` and `@references/03-detailed-style-definition/spacing-and-grid-systems/specimen-index-callout-grid`. |
| **Fill** | `void` ground carrying an unclipped specimen image: the specimen is never cropped to a rectangle (seven of seven). The ground is warm paper in five of seven (lightness $0.81\text{–}0.91$, chroma $0.02\text{–}0.04$), white in one and black in one. Chroma stays low: no field above $C = 0.06$ in six of seven. `solid field` panels, `gradient`, `pattern`: Not specified. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=none)`, `@references/03-detailed-style-definition/surfaces-and-elevation/oxidized-sepia-weathered-patina`, `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`. |
| **Face Relations** | *Adjacent*: Boundary = none beyond the specimen's own outline (seven of seven); `rule` as one frame (one of seven); `overlap` where labels lie on the sheet (two of seven). Difference = `shared` for labels, which keep the paper tone and are told apart by their edge; specimen against ground has boundary-weighted mean $\Delta L \approx 0.14\text{–}0.35$. Junction, Alternation: Not specified. *Non-adjacent*: Dominance = one specimen by area and central position (five of seven); otherwise several specimens of similar rank with the largest in the centre. Echo = detail figures or further specimens in the same treatment placed round the main one (three of seven). Balance = centred mass in all seven (centroid within about $0.1$ of the centre, slightly low); fully `symmetric` in one. Depth order = labels above the sheet (two of two) and above the specimen where they meet (one of two). |

## Formula & Procedural Algorithm
Calibrated specimen plate aspect ratio $R_{\text{plate}}$ with millimeter-equivalent scale ticks $\Delta s$:
$$N_{\text{ticks}} = \left\lfloor \frac{W_{\text{plate}}}{\Delta s} \right\rfloor, \quad L_{\text{patina}}(x, y) = L_0 - \delta_{\text{foxing}} \cdot N_{\text{edge}}(x, y)$$

```text
function render_specimen_dossier(plate_img, specimen_id, scale_mm = 10):
  apply_sepia_patina(base = oklch(0.89, 0.04, 78), edge_darken = 0.06)
  draw_hairline_frame(padding = 24, stroke = 1)                  // optional; most plates leave the ground unframed
  draw_scale_ticks(axis = "side", interval_px = scale_mm * 3.78)  // optional strip along a side edge, outside the specimen area
  mount_specimen_plate(plate_img, center = true, clip = none)    // specimen keeps its own outline on the open ground
  render_micro_metadata(id = specimen_id, font = "tabular-nums", tracking = "0.08em")
```

## Grounded References & Standards
- **Natural History & Archival Plate Cataloguing**, *Standardized Scale Bars & Specimen Taxonomy*.
- **Archival Paper Conservation**, *Modeling Oxidized Cellulose Tone & Foxing Gradients*.
- **Measured sample of seven reproductions (two herbarium specimen sheets and five natural-history plates, 18th–19th century) from an open image repository**, *ground and figure fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid*.
