# Style Deep-Dive: Wabi-Sabi Organic Minimal

`@references/02-rough-visual-competition/styles/wabi-sabi-organic-minimal(contrast_floor=76, radius_scale=1.2)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.62, Radius: 12px, Border: 0px, Shadow: 0.05, Chroma: 0.04, TypeRatio: 1.200, Media: 0.45, Motion: 0.15)`
- **Color & Polarity**: Earthy mineral neutrals—raw clay (`oklch(0.93 0.015 75)`), stone (`oklch(0.86 0.012 85)`), and sumi-ink charcoal (`oklch(0.22 0.01 60)`). Body APCA $|L^c| \ge 76$.
- **Typography**: Quiet *Humanist Serif* or *Light Sans* with generous letter-spacing and unhurried line height ($1.7\text{–}1.85$).
- **Spatial Rhythm**: Intentional *Ma* (negative space) exceeding `60%` of viewport area; asymmetric organic placement with subtle imperfect hand-crafted radii.
- **Companion Techniques**: `@references/03-detailed-style-definition/surfaces-and-elevation/paper-grain-and-tactile-noise`, `@references/03-detailed-style-definition/surfaces-and-elevation/concentric-corner-radius-nesting`, `@references/03-detailed-style-definition/color-systems/earth-mineral-organic`, `@references/03-detailed-style-definition/typography/humanist-warm`, `@references/04-page-and-asset-production/layouts/expressive-spatial-layered`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#7a9033`, `sub=#c2643a`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | `65–95` | `76` | Minimum ink-on-mineral luminance contrast floor |
| `radius_scale` | multiplier | `0.5–2.0` | `1.2` | Multiplier applied to soft organic corner radii |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | No partition; figures are `curve` silhouettes on one ground: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=curve, partition_mode=undivided)`; in six measured ink paintings, none divides the plane with straight cuts, frames or rules, and all six place a few closed, hand-drawn figures on a continuous ground. No figure is geometrically exact (rings are uneven and not exactly closed, straight-sided shapes are freehand). Visibility = `color-field edge`, soft where washes fade into the ground (four of six) and hard where a dark stroke meets it (two of six). Edge energy near the axes is low ($0.26\text{–}0.37$ in five of six). Margins and intervals via `@references/03-detailed-style-definition/spacing-and-grid-systems/luxury-generous-whitespace`. A layout for the genre: `@references/04-page-and-asset-production/layouts/expressive-spatial-layered`. |
| **Fill** | Dominant face = `void`: one warm, low-chroma ground covers $0.65\text{–}0.89$ of the sheet ($0.70$ or more in five of six; $C = 0.01\text{–}0.08$). Figures = `gradient` washes or `solid field` strokes of a single ink hue in four or five tonal steps. Chromatic colour appears only as small seal-sized accents of a few percent at most. `photo`: Not specified. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=none, adjacency_mode=tonal_step)`, toned by `@references/03-detailed-style-definition/color-systems/earth-mineral-organic`. |
| **Face Relations** | *Adjacent*: Boundary = `field edge` with no line; `overlap` in two of six (one figure drawn across its neighbours; two figures touching). Difference = `step`: where washes are used, touching fields are close in lightness (boundary-weighted mean $\Delta L \approx 0.10\text{–}0.16$, with $43\text{–}73\%$ of boundary length under $0.1$, in four of six); a dark stroke on the ground reaches $0.25\text{–}0.42$ (two of six). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = the empty ground by area; one figure or one small group carries all the dark tone. Echo = one motif repeated in different tones and at uneven intervals (three of six). Balance = `asymmetric counterweight`: mirror symmetry in none of the six, and the mass centroid lies far off-centre, low and to one side, in two. Depth order = darker figures in front, paler ones behind (one work); otherwise Not specified. |

## Formula & Procedural Algorithm
- **Ma (Negative Space) Ratio**: Enforce $A_{\text{empty}} / A_{\text{viewport}} \ge 0.60$; asymmetric corner radii $(R_{\text{tl}}, R_{\text{tr}}, R_{\text{br}}, R_{\text{bl}})$ perturbed by $\pm 15\%$ around base $R$.
```text
function render_wabi_sabi_vessel(box, base_R = 12, radius_scale = 1.2):
  R = base_R * radius_scale
  radii = [R * 1.15, R * 0.85, R * 1.10, R * 0.90]
  draw_mineral_surface(box, radii = radii, bg = oklch(0.93, 0.015, 75))
  apply_subtle_grain(alpha = 0.025, blend = "soft-light")
```

## Grounded References & Standards
- **Leonard Koren (1994)**, *Wabi-Sabi: for Artists, Designers, Poets & Philosophers* (imperfection, impermanence, and material humility).
- **Kenya Hara (2007)**, *Designing Design* (emptiness / *Ma* as an active compositional receptacle).
- **Measured sample of six ink paintings (13th–19th century) and one photograph of a hand-formed tea bowl from an open image repository**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid; the sample measures the pictorial tradition the style cites, not interface containers*.
