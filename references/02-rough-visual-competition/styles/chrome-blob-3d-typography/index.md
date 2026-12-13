# Style Deep-Dive: Chrome Blob 3D Typography

`@references/02-rough-visual-competition/styles/chrome-blob-3d-typography(contrast_floor=72, radius_scale=1.6)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.34, Radius: 24px, Border: 1px metallic, Shadow: 16px ambient, Chroma: 0.26, TypeRatio: 1.500, Media: 0.64, Motion: 0.50)`
- **Concept & Tone**: Neo-futuristic sculptural aesthetic centered on inflated liquid-metal 3D bubble lettering, iridescent environment-mapped reflections, spiky tribal star ornaments, and pillowy organic geometry.
- **Color & Polarity**: Deep obsidian or cool silver-slate ground (`oklch(0.14 0.015 260)` or `oklch(0.92 0.01 250)`) reflecting iridescent chrome gradients (`oklch(0.86 0.04 240)` to `oklch(0.75 0.18 310)` and `oklch(0.82 0.15 195)`).
- **Typography**: *Chrome Inflated 3D Bubble Type* and *Liquid Melted Distorted Display* paired with clean micro-grotesque metadata labels.
- **Companion Techniques**: `@references/03-detailed-style-definition/typography/chrome-inflated-3d-bubble-type`, `@references/03-detailed-style-definition/color-systems/metallic-iridescent-sheen`, `@references/04-page-and-asset-production/layouts/kinetic-type-poster-hero`, `@references/04-page-and-asset-production/vectors/acid-chrome-tribal-star-ornament`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#00f0ff`, `sub=#ff2a85`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $60$–$100$ | `72` | Minimum luminance contrast for UI/body text beside chrome 3D forms |
| `radius_scale` | multiplier | $1.0$–$2.0$ | `1.6` | Corner radius multiplier for inflated pill badges and containers |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `nest` + `curve`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=nest, partition_mode=dominant)` placing inflated pillowy `curve`d 3D forms and `24px`-rounded pill badges over an undivided studio ground; Visibility = `visible rule` (`1px` metallic border on pill containers) and `color-field edge` around sculpted 3D silhouettes. Ratios via `@references/04-page-and-asset-production/layouts/kinetic-type-poster-hero`. |
| **Fill** | Dominant ground is deep obsidian or cool silver-slate `solid field`; focal 3D bubble forms carry iridescent metallic `gradient` environment-mapped reflections (specular highlights), paired with `type only` micro-grotesque metadata labels. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=gradient_directed, edge_mode=hairline, adjacency_mode=strict_distinct)` and `@references/03-detailed-style-definition/color-systems/metallic-iridescent-sheen`. `photo`, `pattern`: Not specified. |
| **Face Relations** | *Adjacent*: Boundary = `gap` (generous whitespace) and `overlap` (tribal star ornaments and sculpted 3D forms over ground), plus `rule` (`1px` metallic border) on pill badges. Difference = `distinct` (high-sheen iridescent chrome forms against matte or deep ground). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = inflated 3D centerpiece by visual weight; ground by area. Echo, Balance: Not specified. Depth order = sculpted chrome 3D typography and `16px` ambient-shadowed pill badges sit above the silver-slate or obsidian ground. |

## Formula & Procedural Algorithm
Blinn-Phong metallic environment reflection $I_{\text{chrome}}$ with normal $\vec{N}$, view $\vec{V}$, half-vector $\vec{H}$, and high shininess exponent $p = 64$:
$$I_{\text{chrome}} = k_d (\vec{N}\cdot\vec{L}) + k_s \left(\max(0, \vec{N}\cdot\vec{H})\right)^{64} + k_r E(\vec{R})$$

```text
function render_chrome_3d_type(glyph_mesh, env_map):
  inflate_normals(glyph_mesh, bevel_radius = 0.28)
  for pixel in glyph_mesh:
    R = reflect(-V, pixel.normal)
    iridescent = sample_env_iridescence(env_map, R, hue_shift = 0.18)
    spec = pow(max(0, dot(pixel.normal, H)), 64)
    pixel.color = iridescent + spec * oklch(0.99, 0.0, 0)
```

## Grounded References & Standards
- **Physically Based Metallic Shading**, *High-Exponent Specular Highlights & Environment Reflection*.
- **Sculptural 3D Display Typography**, *Inflated Extrusion & Micro-Text Contrast Pairing*.
