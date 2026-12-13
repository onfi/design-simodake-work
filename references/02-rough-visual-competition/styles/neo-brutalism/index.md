# Style Deep-Dive: Neo-Brutalism

`@references/02-rough-visual-competition/styles/neo-brutalism(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.28, Radius: 0-4px, Border: 3px, Shadow: 0px blur (4,4) offset, Chroma: 0.25, TypeRatio: 1.250, Media: 0.30, Motion: 0.40)`
- **Geometry**: Thick solid borders (`2px–4px` ink), hard zero-blur offset shadows `(4px, 4px, 0px, ink)`.
- **Color**: Stark off-white or pastel ground + pure black ink + hyper-vibrant clashing accents ($C \in [0.20, 0.28]$).

- **Tactile Press Physics**: On `:active`, translate `(+2px, +2px)` and shrink offset shadow to `(2px, 2px, 0px)`.
- **Contrast Guard**: Set text inside bright yellow/lime/pink blocks in pure black (`oklch(0.12 0 0)`) so APCA $|L^c| \ge 75$ holds.
- **Recommended Phase 3/4 Companions**: `color-systems/pastel-postmodern-clash`, `color-systems/high-contrast-apca-accessible`, `typography/brutalist-experimental-display`, `surfaces-and-elevation/hard-offset-brutalist-shadow`, `layouts/orthogonal-modular-grids`, `layouts/bento-asymmetric-feature-grid`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#ffeb3b`, `sub=#ff5252`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho` + `nest`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=dominant)` with `nest`ed rectangular cards (`0px`–`4px` corners); Visibility = `visible rule` (`2px`–`4px` thick solid ink borders). Ratios via `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids` or the Phase 4 partition catalog. |
| **Fill** | Dominant ground is stark off-white or pastel `solid field`; supporting cards carry hyper-vibrant clashing `solid field` accents (`@references/03-detailed-style-definition/color-systems/pastel-postmodern-clash`) paired with pure black ink (`@references/03-detailed-style-definition/color-systems/high-contrast-apca-accessible`). `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=thick_ink, adjacency_mode=strict_distinct)`. `gradient`, `photo`, `pattern`: Not specified. |
| **Face Relations** | *Adjacent*: Boundary = `rule` (`2px`–`4px` solid ink border) and `gap` between cards, with `overlap` where cards cast hard `(4px, 4px, 0px)` ink shadows onto the ground. Difference = `distinct` (high-chroma clashing card fills against off-white/pastel ground). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = stark off-white or pastel ground by area; high-chroma blocks act as focal accents. Echo, Balance: Not specified. Depth order = bordered cards sit above their hard `0px`-blur ink shadow, which sits above the ground. |

## Formula & Procedural Algorithm
```text
function render_brutalist_card(x, y, w, h, fill_oklch, is_pressed = false):
  offset = 2 if is_pressed else 4
  dx = 2 if is_pressed else 0
  draw_rect(x + dx + offset, y + dx + offset, w, h, fill = oklch(0.12, 0, 0)) // Hard shadow
  draw_rect(x + dx, y + dx, w, h, fill = fill_oklch, border = 3, border_color = oklch(0.12, 0, 0))
```
- **Shadow Invariant**: $\sigma_{\text{blur}} = 0\text{ px}$ always; high-chroma fills ($C \in [0.20, 0.28]$) paired with pure black ink.

## Grounded References & Standards
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ high-chroma surface legibility).
- **W3C**, *WCAG 2.2 SC 2.5.8* target size invariants.
