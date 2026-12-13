# Style Deep-Dive: Grainy Aurora Tactile

`@references/02-rough-visual-competition/styles/grainy-aurora-tactile(contrast_floor=76, radius_scale=1.2)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.40, Radius: 16px, Border: 1px subtle, Shadow: 12px diffused, Chroma: 0.24, TypeRatio: 1.333, Media: 0.52, Motion: 0.40)`
- **Concept & Tone**: Atmospheric, tactile-digital aesthetic that grounds multi-stop OKLCH aurora mesh gradients with fine analog film grain, soft diffused glass surfaces, and crisp editorial typography so luminous color fields feel physical rather than synthetic.
- **Color & Polarity**: Deep twilight indigo (`oklch(0.16 0.04 275)`) or warm alabaster (`oklch(0.96 0.01 80)`) suffused with diffused coral (`oklch(0.72 0.18 28)`), amber (`oklch(0.80 0.15 72)`), and teal-violet (`oklch(0.65 0.16 215)`) mesh nodes under a fine monochrome noise veil.
- **Typography**: Balanced *Editorial Serif Contrast* or *Neo-Grotesque System* with generous tracking and clean scrim-backed readability.
- **Companion Techniques**: `@references/03-detailed-style-definition/color-systems/grainy-film-gradient`, `@references/03-detailed-style-definition/color-systems/atmospheric-mesh-gradient-stops`, `@references/03-detailed-style-definition/surfaces-and-elevation/frosted-glassmorphism-surface`, `@references/03-detailed-style-definition/typography/editorial-serif-contrast`, `@references/03-detailed-style-definition/typography/neo-grotesque-system`, `@references/04-page-and-asset-production/layouts/full-bleed-editorial-hero`, `@references/04-page-and-asset-production/layouts/bento-asymmetric-feature-grid`, `@references/04-page-and-asset-production/vectors/fractal-noise-paper-grain-filter`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#f43f5e`, `sub=#6366f1`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $65$–$100$ | `76` | Minimum luminance contrast for text over grained aurora fields |
| `radius_scale` | multiplier | $0.5$–$1.8$ | `1.2` | Corner radius multiplier for soft tactile cards and pills |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `nest`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=nest, partition_mode=dominant)`; soft rounded cards and pills (`16px` radius) nested over an undivided continuous aurora field, with subtle `visible rule` borders or `invisible` mesh transitions. Partition ratios via `@references/04-page-and-asset-production/layouts/full-bleed-editorial-hero` and `@references/04-page-and-asset-production/layouts/bento-asymmetric-feature-grid`. |
| **Fill** | Dominant face = `gradient` (inverse-distance weighted OKLCH aurora mesh overlaid with zero-mean monochrome film grain); supporting faces = translucent `solid field` scrim cards (`alpha` 0.18, backdrop blur) carrying editorial `type only`. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=gradient_directed, edge_mode=hairline, adjacency_mode=tonal_step)`, `@references/03-detailed-style-definition/color-systems/grainy-film-gradient`, `@references/03-detailed-style-definition/color-systems/atmospheric-mesh-gradient-stops`. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (scrim cards sit over the grained aurora mesh, with `invisible` continuous transitions between mesh nodes). Difference = `step` (frosted scrim over the luminous grained field). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = grained aurora mesh ground by area. Depth order = scrim-backed cards and typography sit above the grained aurora backdrop. Echo, Balance: Not specified. |

## Formula & Procedural Algorithm
Inverse-distance weighted OKLCH mesh interpolation $M(x, y)$ combined with zero-mean tactile film grain $\eta(x, y) \in [-g, +g]$ ($g = 0.045$):
$$C_{\text{tactile}}(x, y) = \frac{\sum_{i=1}^K w_i(x, y)\, C_i}{\sum_{i=1}^K w_i(x, y)} + \eta(x, y), \quad w_i(x, y) = \frac{1}{\|(x, y) - \vec{p}_i\|^2 + \epsilon}$$

```text
function render_grainy_aurora(canvas_W, canvas_H, nodes, grain_amp = 0.045):
  for y in 0..canvas_H, x in 0..canvas_W:
    base = idw_oklch_blend(x, y, nodes, eps = 1200)
    noise = fractal_grain(x, y, octaves = 3, amp = grain_amp)
    canvas[x, y] = clamp_oklch(base + noise)
  draw_scrim_card(alpha = 0.18, blur = 16, radius = 16)
```

## Grounded References & Standards
- **OKLCH Perceptual Gradient Interpolation**, *Avoiding Muddy Midpoints in Multi-Stop Meshes*.
- **Analog Film Grain & Dithering**, *Banding Suppression via High-Frequency Luminance Noise*.
