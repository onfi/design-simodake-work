# Style Deep-Dive: Psychedelic Vibrating Poster

`@references/02-rough-visual-competition/styles/psychedelic-vibrating-poster(contrast_floor=65, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.08, Radius: 24px organic, Border: 0px, Shadow: 0px, Chroma: 0.34, TypeRatio: 1.778, Media: 0.65, Motion: 0.45)`
- Optical-vibration poster aesthetic pairing melted, space-filling hand-drawn display lettering with iso-luminant complementary color pairs, sinuous organic framing, and radial symmetry. Ideal for music festivals, cultural events, and expressive visual storytelling.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/vibrating-complementary-psyche`, `@references/03-detailed-style-definition/typography/liquid-melted-distorted-display`, `@references/04-page-and-asset-production/vectors/psychedelic-art-nouveau-frame`, `@references/04-page-and-asset-production/layouts/mandala-radial-editorial-spread`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#e20263`, `sub=#7eaa01`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$95$ | `65` | Contrast floor for legible event metadata and navigation controls |
| `radius_scale` | multiplier | $0.5$–$1.5$ | `1.0` | Organic contour curvature multiplier |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `curve` + `polar`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=curve, partition_mode=dominant)` using sinuous organic framing (`24px` organic contours) and `polar` radial symmetry, paired with a `strip` band for accessible event metadata; Visibility = `color-field edge` (borderless iso-luminant boundaries). Ratios via `@references/04-page-and-asset-production/layouts/mandala-radial-editorial-spread`. |
| **Fill** | Dominant organic frame and space-filling melted lettering carry iso-luminant complementary `solid field` pairs; supporting metadata strip carries high-contrast `solid field` and `type only` event text. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=none, adjacency_mode=strict_distinct)` and `@references/03-detailed-style-definition/color-systems/vibrating-complementary-psyche`. `gradient`, `photo`, `pattern`: Not specified. |
| **Face Relations** | *Adjacent*: Boundary = `field edge` (no border, no shadow; complementary hues meet directly at near-equal lightness). Difference = `distinct` by complementary hue ($\Delta H \in [160^\circ, 200^\circ]$) at iso-luminance ($|L^*_1 - L^*_2| \le 0.05$). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = space-filling melted display lettering (`0.88` fill ratio) and organic frame dominate by area, while the accessible metadata band carries functional legibility. Echo: Not specified. Balance = `radial` symmetry. Depth order: Not specified. |

## Formula & Procedural Algorithm
Chromatic vibration occurs when opposing hues $H_1, H_2$ ($|H_1 - H_2| \approx 180^\circ$) share near-equal lightness $\Delta L^* \le 0.05$, while functional metadata enforces `contrast_floor`:
$$\Delta H \in [160^\circ, 200^\circ], \quad |L^*_1 - L^*_2| \le 0.05, \quad |L^c|_{\text{metadata}} \ge \text{contrast\_floor}$$

```text
function render_vibrating_poster(headline, metadata, base_hue = 320):
  hue_comp = (base_hue + 180) % 360
  fill_organic_frame(oklch(0.62, 0.32, base_hue))
  draw_melted_display(headline, oklch(0.63, 0.32, hue_comp), fill_ratio = 0.88)
  render_accessible_band(metadata, min_apca = 65)
```

## Grounded References & Standards
- **Optical Color Theory & Poster Traditions**, *Iso-Luminant Complementary Vibration & Space-Filling Lettering*.
- **W3C**, *WCAG 2.2 AA* (dedicated high-contrast band for critical event/navigation text).
