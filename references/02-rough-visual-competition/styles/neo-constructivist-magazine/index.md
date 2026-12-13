# Style Deep-Dive: Neo-Constructivist Magazine

`@references/02-rough-visual-competition/styles/neo-constructivist-magazine(contrast_floor=80, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.26, Radius: 0px, Border: 4px thick bar, Shadow: 0px, Chroma: 0.24, TypeRatio: 1.618, Media: 0.45, Motion: 0.40)`
- Bold geometric editorial system uniting stark red-black-white palettes, heavy structural rule bars, diagonal constructivist axes, and disciplined condensed sans-serif display typography. Ideal for cultural magazines, music press, and high-impact editorial launches.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/constructivist-red-black-white`, `@references/03-detailed-style-definition/typography/geometric-sans-constructivist`, `@references/03-detailed-style-definition/spacing-and-grid-systems/diagonal-axis-constructivist-grid`, `@references/03-detailed-style-definition/surfaces-and-elevation/thick-structural-bar-rule-framing`, `@references/04-page-and-asset-production/layouts/diagonal-poster-agitation-layout`, `@references/04-page-and-asset-production/vectors/constructivist-wedge-and-circle`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#d92626`, `sub=#f5c518`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $65$–$105$ | `80` | Minimum luminance contrast for triadic ink and reversed headlines |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (constructivist bars remain `0px`) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho` + `diag` (orthogonal base anchored by heavy rule bars and diagonal headline axes): `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=diag, partition_mode=dominant)`; axis placement via `@references/03-detailed-style-definition/spacing-and-grid-systems/diagonal-axis-constructivist-grid` and `@references/04-page-and-asset-production/layouts/diagonal-poster-agitation-layout`. Visibility: `visible rule` (heavy structural rule bars). |
| **Fill** | Dominant face is `solid field` (stark triadic red-black-white ground); supporting faces are `photo` (high-contrast duotone imagery), `type only` (condensed sans-serif display), and `solid field` (signal-red bars and wedges). `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=rule_heavy, adjacency_mode=strict_distinct)`, `@references/03-detailed-style-definition/color-systems/constructivist-red-black-white`. |
| **Face Relations** | *Adjacent*: Boundary = `rule` (heavy structural bars) or `overlap` (diagonal bar and headline crossing imagery); Difference = `distinct` (stark triadic ink/signal contrast); Alternation, Junction: Not specified. *Non-adjacent*: Dominance = canvas ground by area, with signal-red bars carrying the primary chromatic accent; Echo = diagonal angle repeats across bars and headline vectors; Balance = `asymmetric counterweight`; Depth order = diagonal bars and reversed headlines sit above duotone photography. |

## Formula & Procedural Algorithm
Diagonal structural tension aligns primary headline vectors at angle $\theta \in \{0^\circ, \pm 15^\circ, \pm 30^\circ\}$ anchored by orthogonal rule bars:
$$\vec{T}_{\text{axis}} = (\cos\theta, \sin\theta), \quad |L^c|_{\text{signal}} \ge \text{contrast\_floor}$$

```text
function layout_neo_constructivist_cover(headline, media, angle_deg = -15):
  fill_canvas(oklch(0.96, 0.01, 90))
  draw_diagonal_bar(angle_deg, thickness_px = 16, color = oklch(0.55, 0.24, 28))
  place_duotone_photo(media, contrast = 1.35)
  render_condensed_headline(headline, angle_deg = angle_deg, min_apca = 80)
```

## Grounded References & Standards
- **Constructivist & Late-20th-Century Editorial Design**, *Triadic Signal Color & Heavy Rule Architecture*.
- **W3C**, *WCAG 2.2 AA* (verified luminance contrast on signal-red and black surfaces).
