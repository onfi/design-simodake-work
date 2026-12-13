# Style Deep-Dive: Constructivist Diagonal Poster

`@references/02-rough-visual-competition/styles/constructivist-diagonal-poster(contrast_floor=82, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.25, Radius: 0px, Border: 3px solid, Shadow: 0px, Chroma: 0.24, TypeRatio: 1.618, Media: 0.35, Motion: 0.45)`
- Structural poster geometry anchored by one dominant diagonal axis (measured between about $10^\circ$ and $70^\circ$ off the horizontal; some works stay axis-aligned), stark vermilion-black-bone triad, heavy geometric rule bars, and bold constructivist sans-serif wedges.
- **Recommended Phase 3/4 Companions**: `@references/04-page-and-asset-production/vectors/constructivist-wedge-and-circle`, `@references/03-detailed-style-definition/typography/geometric-sans-constructivist`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#d42b23`, `sub=#111111`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $65$–$105$ | `82` | Minimum luminance contrast for vermilion and black poster planes |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (`0px` for bars and wedges, `50%` for discs) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `diag`, with `ortho` as the measured alternative: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=diag)`; in seven measured works, four are organised by one dominant diagonal (edges within $10^\circ$ of horizontal or vertical carry $0.13\text{–}0.31$ of edge energy) and three stay axis-aligned ($0.39\text{–}0.56$). The diagonal lies between about $10^\circ$ and $70^\circ$ off the horizontal, and one work turns a whole perpendicular system by about $20^\circ$. A wedge piercing a circle appears in one of seven; a disc, wheel, or globe arc in three; radial sectors (`polar`) in one. Visibility = `color-field edge` and photo-cutout silhouette in all seven; thin drawn rules occur as accents in four and never divide the main fields. Ratios via `@references/04-page-and-asset-production/layouts/diagonal-poster-agitation-layout` and `@references/03-detailed-style-definition/spacing-and-grid-systems/diagonal-axis-constructivist-grid`. |
| **Fill** | Flat `solid field` planes with monochrome `photo` cutouts: five of seven measured works carry photographs and two are flat fields only. Every measured work has a red field (hue $\approx 28\text{–}36^\circ$, $C \approx 0.13\text{–}0.23$) covering between $4\%$ and $26\%$ of the area, and a near-black field; the ground is off-white in four, dark in two, and yellow in one, and one further hue (tan or yellow) joins in two. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=none, adjacency_mode=strict_distinct)` with `fill_mode=photo_clip` for cutouts, `@references/03-detailed-style-definition/color-systems/constructivist-red-black-white`. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (six of seven: a wedge driven into a disc, lettering over photographs, giant letters over one another, photo strips interleaved with red planes, a figure over a field) and `field edge`. Difference = `distinct`; the lightness step is strongest in flat-only work (boundary-weighted mean $\Delta L \approx 0.35$) and lower where photographs supply mid-greys ($\approx 0.19\text{–}0.29$ in six of seven). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = a single element at exaggerated scale (five of seven); red is the only strong chroma. Echo = small shapes repeat the dominant form or direction (two of seven); lettering runs both along the diagonal and on horizontal lines in three of the four diagonal works. Balance = `asymmetric counterweight`; the mass centroid sits off-centre in three of seven and near the centre in four. Depth order = lettering above photo figures above flat fields (where they overlap). |

## Formula & Procedural Algorithm
The canvas $\Omega = [0,1]^2$ partitions into light/dark fields with a piercing wedge, disc, and **high-contrast monochrome photomontage / typophoto cutout** $\mathcal{P}$, while typographic elements $\mathcal{T}$ are decoupled ($\operatorname{fill}(T_j)=\emptyset$, $\operatorname{border}(T_j)=\emptyset$) and combine **directional coupling** along local geometric thrusts ($\theta_T \in [\theta_d - 20^\circ, \theta_d]$) with **orthogonal ($0^\circ / 90^\circ$) functional anchors** via `@references/00-aesthetics/geometry-typography-coupling`—never tilting all text to a single rigid angle:
$$C_{\text{signal}} = \text{oklch}(0.56, 0.24, 26), \quad C_{\text{paper}} = \text{oklch}(0.94, 0.02, 85), \quad C_{\text{ink}} = \text{oklch}(0.14, 0.01, 260)$$

```text
function build_constructivist_poster(w, h, axis_deg = 35):
  fill_canvas(oklch(0.94, 0.02, 85))
  draw_diagonal_bar(angle = axis_deg, thickness = h * 0.06, color = oklch(0.14, 0.01, 260))
  draw_wedge(tip = (w * 0.62, h * 0.45), angle = axis_deg, color = oklch(0.56, 0.24, 26))
  draw_disc(cx = w * 0.28, cy = h * 0.35, r = min(w, h) * 0.18, color = oklch(0.14, 0.01, 260))
  set_display_type(angle = axis_deg, weight = 800, tracking = "-0.03em")
```

## Grounded References & Standards
- **1920s Constructivist Graphic Design**, *Utilitarian Geometry, Photomontage & Triadic Print Ink*.
- **OKLCH Perceptual Color Space**, *Chroma-Balanced Signal Red & Warm Paper Ground*.
- **Movement overviews, encyclopedia entries, and an exhibition page on 1920s photomontage posters**, *wedge piercing a circle, flat colour planes with photographic fragments, layered depth, dominant element at exaggerated scale*.
- **Essay (2017) on diagonals in early Soviet graphic design**, *single energetic diagonal as the organising axis*.
- **Measured sample of seven poster reproductions (1919–1931, two designers) from an open image repository**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid*.
