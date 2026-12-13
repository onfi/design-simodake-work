# Style Deep-Dive: Japanese Geometric Illusion

`@references/02-rough-visual-competition/styles/japanese-geometric-illusion(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.40, Radius: 0px, Border: 1px solid, Shadow: 0px, Chroma: 0.18, TypeRatio: 1.414, Media: 0.45, Motion: 0.30)`
- Precision optical-illusion and impossible-geometry style rooted in Japanese geometric constructivism, combining interlocking isometric tessellations, compass-drawn emblems, and traditional mineral (*wairo*) color harmonies.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/logos/japanese-kamon-compass-construction`, `@references/03-detailed-style-definition/color-systems/japanese-traditional-wairo`, `@references/03-detailed-style-definition/typography/geometric-sans-constructivist`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes`, `@references/04-page-and-asset-production/layouts/full-bleed-interactive-canvas`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#f5d018`, `sub=#111111`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum luminance contrast between adjacent tessellation facets |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (geometric planes favor `0px`) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `tess` only: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=tess, partition_mode=modular)` with identical rhombic cells of $60^\circ / 120^\circ$ angles laid on three isometric axes $120^\circ$ apart; three cells meet at each $120^\circ$ vertex and six at each $60^\circ$ vertex. One motif repeats across the field. Cell geometry via `@references/04-page-and-asset-production/vectors/optical-illusion-tessellation-tile`; field framing via `@references/04-page-and-asset-production/layouts/full-bleed-interactive-canvas`. Cut visibility: Not specified. |
| **Fill** | `solid field` on every cell, in three lightness levels; few broad flat fields overall, no photo. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, adjacency_mode=tonal_step)` with tones from `@references/03-detailed-style-definition/color-systems/japanese-traditional-wairo`. |
| **Face Relations** | *Adjacent*: Difference = `step`; a cell's tone is fixed by its orientation (one orientation lightest, the other two darker), so the three-tone field reads as cubes that reverse between two depth readings. Boundary, Junction: Not specified. *Non-adjacent*: Echo = every cell of the same orientation carries the same tone across the whole field; figure and ground may swap between two tones. Dominance, Balance: Not specified. |

## Formula & Procedural Algorithm
Isometric basis projection $(x_{\text{iso}}, y_{\text{iso}})$ at $\alpha = 30^\circ$ with three-tone figure-ground value stepping:
$$\begin{bmatrix} x_{\text{iso}} \\ y_{\text{iso}} \end{bmatrix} = \begin{bmatrix} \cos 30^\circ & -\cos 30^\circ \\ \sin 30^\circ & \sin 30^\circ \end{bmatrix} \begin{bmatrix} u \\ v \end{bmatrix} + \begin{bmatrix} 0 \\ -w \end{bmatrix}$$

```text
function render_geometric_illusion(grid_u, grid_v, tile_size = 48):
  palette = load_wairo_triad(light = 0.88, mid = 0.56, dark = 0.22)
  for u in range(grid_u):
    for v in range(grid_v):
      (x, y) = iso_project(u * tile_size, v * tile_size, angle_deg = 30)
      draw_rhombus_facet(x, y, face = "top", fill = palette.light)
      draw_rhombus_facet(x, y, face = "left", fill = palette.mid)
      draw_rhombus_facet(x, y, face = "right", fill = palette.dark)
```

## Grounded References & Standards
- **Optical & Impossible Geometry**, *Isometric Figure-Ground Ambiguity & Tessellation*.
- **Traditional Japanese Crest (*Kamon*) Construction**, *Compass-and-Straightedge Proportions*.
- **Rhombic Three-Direction Tessellation (encyclopedic geometry references)**, *$60^\circ/120^\circ$ cells, three shading levels assigned by cell orientation, reversible-cube reading*.
- **Isometric Projection & Impossible Figures (encyclopedic geometry references)**, *three axes $120^\circ$ apart; depth that cannot be resolved locally*.
- **Post-war Japanese Poster Archives (1968–1984 exhibition posters) & designer interviews**, *single repeated motif, flat two-tone figure-ground reversal, few broad color fields*.
