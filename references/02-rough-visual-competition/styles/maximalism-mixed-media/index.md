# Style Deep-Dive: Maximalism (Mixed Media)

`@references/02-rough-visual-competition/styles/maximalism-mixed-media(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.15, Radius: 8px, Border: 2px, Shadow: 16px, Chroma: 0.24, TypeRatio: 1.414, Media: 0.70, Motion: 0.60)`
- **Color**: Triadic or Tetradic high-chroma schemes ($C \ge 0.20$) anchored by 1 dominant background ground to prevent total chaos.
- **Hierarchy**: Compensate for low whitespace ($0.15$) by boosting scale contrast ($r \ge 1.414$) and isolating primary CTAs in high-contrast containers.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/triadic-tetradic`, `@references/03-detailed-style-definition/typography/oversized-display-poster`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes`, `@references/04-page-and-asset-production/layouts/expressive-spatial-layered`.
- Even in maximalist layouts, keep global navigation ($n \le 7$, Hick-Hyman) and primary CTAs instantly recognizable with APCA $|L^c| \ge 75$.

- **Signature Colors (Main / Sub / Polarity)**: `main=#f725a0`, `sub=#fad141`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `nest`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=nest, partition_mode=dominant)` placing multiple mixed-media layers (`8px` corners, `2px` borders) over one dominant background ground; Visibility = `visible rule` (`2px` borders) and `color-field edge`. Ratios and multi-plane overlap via `@references/04-page-and-asset-production/layouts/expressive-spatial-layered`. |
| **Fill** | Dominant face is a single anchoring `solid field` ground; supporting layers mix `photo`, `pattern`, `solid field` (triadic/tetradic high-chroma accents via `@references/03-detailed-style-definition/color-systems/triadic-tetradic`), and `type only` display type, with isolated high-contrast `solid field` CTA containers. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=photo_clip, edge_mode=thick_ink, adjacency_mode=strict_distinct)`. `gradient`: Not specified. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (multi-layer Z-stacking) and `rule` (`2px` borders on containers). Difference = `distinct` (triadic/tetradic high-chroma fills and mixed media against the anchoring ground). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = single background ground anchors the canvas while high-contrast CTA containers and large display type establish hierarchy. Echo, Balance: Not specified. Depth order = isolated primary CTAs and top Z-layers (`16px` shadow) sit above dense media layers and the background ground. |

## Formula & Procedural Algorithm
```text
function render_maximalist_canvas(W, H, layers, cta):
  fill_dominant_ground(0, 0, W, H, color = ground_oklch)
  for layer in layers: draw_layered(layer, z = layer.z)
  draw_isolated_cta(cta, pad = 24, apca_min = 75, nav_count_max = 7)
```
- **Navigation Guard**: Keep global navigation ($n \le 7$) and primary CTA contrast $\ge 75\ L^c$ isolated from background density.

## Grounded References & Standards
- **Hick (1952) & Hyman (1953)**, choice-reaction entropy bounds ($n \le 7$).
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ CTA isolation).
