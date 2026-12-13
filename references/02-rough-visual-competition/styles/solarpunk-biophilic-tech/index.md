# Style Deep-Dive: Solarpunk Biophilic Tech

`@references/02-rough-visual-competition/styles/solarpunk-biophilic-tech(contrast_floor=70, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.40, Radius: 16px, Border: 1px translucent, Shadow: 0px 12px 32px soft, Chroma: 0.14, TypeRatio: 1.333, Media: 0.40, Motion: 0.35)`
- Sunlit ecological futurism blending organic curved containers, botanical sage and terracotta accents, warm alabaster grounds, and clean technical telemetry—evoking sustainable architecture and regenerative technology.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/earth-mineral-organic`, `@references/03-detailed-style-definition/surfaces-and-elevation/concentric-corner-radius-nesting`, `@references/03-detailed-style-definition/typography/humanist-warm`, `@references/04-page-and-asset-production/layouts/bento-asymmetric-feature-grid`, `@references/04-page-and-asset-production/motion-and-interaction/scroll-linked-parallax-depth`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#166534`, `sub=#fbbf24`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `70` | Minimum luminance contrast for botanical and telemetry text |
| `radius_scale` | multiplier | $0.5$–$2.0$ | `1.0` | Corner radius multiplier (biophilic surfaces favor `16px`+) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `nest`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=nest, partition_mode=dominant)`; organic curved rectangular panels (`16px`+ radius) nested over a warm alabaster ground, edged by a translucent `visible rule` or soft sunlit elevation shadow, with concentric inner radii. Partition ratios via Phase 4 layouts such as `@references/04-page-and-asset-production/layouts/bento-asymmetric-feature-grid`. |
| **Fill** | Dominant face = `void` (warm alabaster ground); supporting faces = `solid field` biophilic panels with soft sunlit elevation shadow and botanical sage/terracotta accent bars. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=none, adjacency_mode=tonal_step)`, `@references/03-detailed-style-definition/color-systems/earth-mineral-organic`, `@references/03-detailed-style-definition/surfaces-and-elevation/concentric-corner-radius-nesting`. |
| **Face Relations** | *Adjacent*: Boundary = `gap` (open alabaster ground separating curved panels) or translucent `rule`. Difference = `step` (warm alabaster panel over ground) with `distinct` botanical sage/terracotta accent bars. Alternation, Junction: Not specified. *Non-adjacent*: Dominance = warm alabaster ground by area, with botanical accents marking focal telemetry. Depth order = elevated panels sit above the ground via soft sunlit shadow. Echo, Balance: Not specified. |

## Formula & Procedural Algorithm
Naturalistic botanical palette in OKLCH with soft sunlit elevation shadow $\sigma_{\text{sun}}$:
$$C_{\text{moss}} = \text{oklch}(0.58, 0.14, 145), \quad r_{\text{card}} = 16\text{ px} \cdot \text{radius\_scale}$$

```text
function render_solarpunk_panel(w, h, radius_scale = 1.0):
  r = 16 * radius_scale
  draw_rounded_rect(w, h, radius = r, fill = oklch(0.97, 0.015, 95),
                    shadow = "0 12px 32px oklch(0.35 0.04 145 / 0.10)")
  draw_botanical_accent_bar(w = 4, color = oklch(0.58, 0.14, 145))
```

## Grounded References & Standards
- **Biophilic Design Principles**, *Natural Light, Organic Forms & Ecological Harmony*.
- **WCAG 2.2 / APCA**, *Warm Surface & Botanical Accent Contrast*.
