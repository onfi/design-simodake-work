# Style Deep-Dive: Vernacular Psyche Collage

`@references/02-rough-visual-competition/styles/vernacular-psyche-collage(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.14, Radius: 0px, Border: 2px solid, Shadow: 4px offset, Chroma: 0.30, TypeRatio: 1.500, Media: 0.65, Motion: 0.35)`
- Eclectic, anti-hierarchical collage style combining inverted/upside-down vernacular poster framing, vibrating complementary color clashes, radial sunbursts, and cut-and-paste found imagery.
- **Recommended Phase 3/4 Companions**: `@references/04-page-and-asset-production/layouts/upside-down-vernacular-poster-layout`, `@references/03-detailed-style-definition/color-systems/vibrating-complementary-psyche`, `@references/03-detailed-style-definition/typography/ransom-cutout-mixed-font`, `@references/03-detailed-style-definition/surfaces-and-elevation/hard-offset-brutalist-shadow`, `@references/04-page-and-asset-production/vectors/radial-sunburst-and-concentric-rings`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#ff3b8e`, `sub=#1982d8`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum luminance contrast for overlaid display text |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (cut-paper collage favors `0px`) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `polar` + `nest`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=polar, partition_mode=dominant)`; radial sunburst rays behind freely placed, inverted (`180°` rotated) cut-paper collage plates (`0px` radius) with `2px` solid `visible rule` borders and `4px` offset shadows. Layout and sunburst geometry via `@references/04-page-and-asset-production/layouts/upside-down-vernacular-poster-layout` and `@references/04-page-and-asset-production/vectors/radial-sunburst-and-concentric-rings`. |
| **Fill** | Dominant face = `pattern` (vibrating complementary radial sunburst); supporting faces = `photo` (cut-and-paste found imagery), `solid field` high-contrast backing plates, and mixed-scale vernacular `type only` stamps. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=pattern_hatch, edge_mode=hairline, adjacency_mode=strict_distinct)`, `@references/03-detailed-style-definition/color-systems/vibrating-complementary-psyche`. |
| **Face Relations** | *Adjacent*: Boundary = `field edge` (between alternating sunburst rays) and `overlap` (cut-paper cutouts and backing plates layered over the sunburst, edged by `2px` solid `rule`s and `4px` offset shadows). Difference = `distinct` (complementary hue opposition $\Delta h \approx 180^\circ$). Alternation = complementary hues swap on every other sunburst ray around the radial center. Junction: Not specified. *Non-adjacent*: Dominance = dense radial sunburst and focal inverted cutout. Depth order = text backing plates and vernacular stamps sit above the focal cutout, which sits above the radial sunburst. Echo, Balance: Not specified. |

## Formula & Procedural Algorithm
Complementary hue opposition $\Delta h \approx 180^\circ$ with radial sunburst ray density $N_{\text{rays}}$ and inverted focal rotation $\theta = 180^\circ$:
$$h_2 = (h_1 + 180^\circ) \bmod 360^\circ, \quad \theta_{\text{ray}}(i) = \frac{2\pi i}{N_{\text{rays}}}$$

```text
function compose_vernacular_collage(canvas, focal_cutout, base_hue = 35):
  draw_radial_sunburst(rays = 24, hue_a = base_hue, hue_b = (base_hue + 180) % 360)
  place_cutout(focal_cutout, rotation_deg = 180, shadow_offset = (4, 4))
  scatter_vernacular_stamps(count = 5, mixed_type_scales = [1.0, 1.5, 2.25])
  enforce_text_backing_plate(contrast_floor = 75)
```

## Grounded References & Standards
- **Post-War Vernacular & Psychedelic Collage**, *Optical Complementary Vibration & Inverted Composition*.
- **Gestalt Figure-Ground Separation**, *High-Contrast Backing Plates over Dense Collages*.
