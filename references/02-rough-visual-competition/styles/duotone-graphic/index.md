# Style Deep-Dive: Duotone Graphic

`@references/02-rough-visual-competition/styles/duotone-graphic(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.35, Radius: 4px, Border: 1px, Shadow: 0, Chroma: 0.22, TypeRatio: 1.333, Media: 0.55, Motion: 0.25)`
- **Color Mapping**: Given normalized image luminance $Y \in [0, 1]$, map $\text{Color}(Y) = \text{lerp}_{\text{OKLCH}}(\text{ShadowPole},\ \text{HighlightPole},\ Y)$.
- **Pole Bounds**: Keep shadow pole $L \le 0.22$ and highlight pole $L \ge 0.78$ so imagery retains crisp tonal punch.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/oklch-perceptual-ramp`, `@references/03-detailed-style-definition/typography/condensed-compressed-headline`, `@references/04-page-and-asset-production/layouts/typophoto-asymmetric-spread`.

- Pair duotone imagery with bold display sans or condensed grotesque headings set cleanly over solid/duotone regions.
- Never apply duotone to e-commerce product photos where true-to-life color accuracy is required.

- **Signature Colors (Main / Sub / Polarity)**: `main=#0078bf`, `sub=#ff48b0`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=dominant)`; crisp rectangular graphic and image regions (`4px` radius, `1px` border) arranged on an orthogonal layout (`@references/04-page-and-asset-production/layouts/typophoto-asymmetric-spread`). Partition ratios via Phase 4 layouts. |
| **Fill** | Dominant face = `photo` (luminance-mapped duotone imagery between shadow pole $L \le 0.22$ and highlight pole $L \ge 0.78$ via `@references/03-detailed-style-definition/color-systems/oklch-perceptual-ramp`); supporting faces = `solid field` regions (solid shadow/highlight pole fills) carrying bold display `type only`. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=photo_clip, edge_mode=hairline, adjacency_mode=strict_distinct)`. |
| **Face Relations** | *Adjacent*: Boundary = `field edge` or `rule` (`1px` border), with `overlap` where display headlines are set over solid or low-frequency duotone regions. Difference = `distinct` (high tonal contrast between shadow and highlight poles). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = duotone imagery and solid graphic blocks. Depth order = display typography sits above solid or low-frequency duotone regions. Echo, Balance: Not specified. |

## Formula & Procedural Algorithm
```text
function render_duotone_image(pixels, shadow_oklch, highlight_oklch):
  assert shadow_oklch.L <= 0.22 and highlight_oklch.L >= 0.78
  for px in pixels:
    Y = 0.2126 * px.R + 0.7152 * px.G + 0.0722 * px.B
    px.out = lerp_oklch(shadow_oklch, highlight_oklch, Y)
```
- **Contrast Rule**: Place headlines over solid/low-frequency regions where APCA $|L^c| \ge 75$ is guaranteed.

## Grounded References & Standards
- **Björn Ottosson (2020)**, *Oklab / OKLCH* perceptual luminance interpolation.
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ text-over-duotone).
