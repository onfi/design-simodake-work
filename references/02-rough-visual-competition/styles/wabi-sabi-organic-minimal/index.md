# Style Deep-Dive: Wabi-Sabi Organic Minimal

`@references/02-rough-visual-competition/styles/wabi-sabi-organic-minimal(contrast_floor=76, radius_scale=1.2)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.62, Radius: 12px, Border: 1px, Shadow: 0.05, Chroma: 0.04, TypeRatio: 1.200, Media: 0.45, Motion: 0.15)`
- **Color & Polarity**: Earthy mineral neutrals—raw clay (`oklch(0.93 0.015 75)`), stone (`oklch(0.86 0.012 85)`), and sumi-ink charcoal (`oklch(0.22 0.01 60)`). Body APCA $|L^c| \ge 76$.
- **Typography**: Quiet *Humanist Serif* or *Light Sans* with generous letter-spacing and unhurried line height ($1.7\text{–}1.85$).
- **Spatial Rhythm**: Intentional *Ma* (negative space) exceeding `60%` of viewport area; asymmetric organic placement with subtle imperfect hand-crafted radii.
- **Companion Techniques**: `@references/03-detailed-style-definition/spacing-and-grid-systems/luxury-generous-whitespace`, `@references/03-detailed-style-definition/surfaces-and-elevation/paper-grain-and-tactile-noise`, `@references/03-detailed-style-definition/surfaces-and-elevation/concentric-corner-radius-nesting`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | `65–95` | `76` | Minimum ink-on-mineral luminance contrast floor |
| `radius_scale` | multiplier | `0.5–2.0` | `1.2` | Multiplier applied to soft organic corner radii |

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
