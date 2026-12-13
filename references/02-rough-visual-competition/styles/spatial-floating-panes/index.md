# Style Deep-Dive: Spatial Floating Panes

`@references/02-rough-visual-competition/styles/spatial-floating-panes(contrast_floor=75, radius_scale=1.25)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.42, Radius: 20px, Border: 1px, Shadow: 0.35, Chroma: 0.08, TypeRatio: 1.250, Media: 0.40, Motion: 0.45)`
- **Color & Polarity**: Neutral ambient backdrop (`oklch(0.18 0.015 h0)` or `oklch(0.92 0.01 h0)`) with translucent elevated panes (`alpha = 0.72–0.85`), specular top-edge `1px` rim highlight, and soft multi-layered depth shadows. Body APCA $|L^c| \ge 75$.
- **Typography**: Clean *Neo-Grotesque* with generous tracking on elevated headers; hierarchy reinforced by z-plane separation ($z_0 < z_1 < z_2$) and scale ($r = 1.250$).
- **Spatial Rhythm**: Panes float with $16\text{–}24\text{ px}$ inter-pane breathing room; nested inner radii follow $R_{\text{inner}} = \max(0, R_{\text{outer}} - p_{\text{pad}})$.
- **Companion Techniques**: `@references/03-detailed-style-definition/surfaces-and-elevation/multi-layer-ambient-shadow`, `@references/03-detailed-style-definition/surfaces-and-elevation/concentric-corner-radius-nesting`, `@references/03-detailed-style-definition/surfaces-and-elevation/liquid-glass-specular-refraction`, `@references/03-detailed-style-definition/color-systems/adaptive-light-dark-inversion`, `@references/03-detailed-style-definition/typography/neo-grotesque-system`, `@references/04-page-and-asset-production/layouts/multi-window-desktop-canvas`, `@references/04-page-and-asset-production/layouts/bento-asymmetric-feature-grid`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#0a84ff`, `sub=#ff9f0a`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | `60–95` | `75` | Minimum text-on-pane luminance contrast floor |
| `radius_scale` | multiplier | `0.5–2.0` | `1.25` | Multiplier applied to base pane corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `nest`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=nest, partition_mode=dominant)`; rounded rectangular floating panes nested over an ambient backdrop, separated by `gap` (inter-pane breathing room) and bounded by a `visible rule` (`1px` top-edge specular rim) with concentric inner corner radii. Partition ratios via `@references/04-page-and-asset-production/layouts/multi-window-desktop-canvas` and `@references/04-page-and-asset-production/layouts/bento-asymmetric-feature-grid`. |
| **Fill** | Dominant face = `solid field` (neutral dark or light ambient backdrop); supporting faces = translucent `solid field` elevated panes (`alpha` 0.72–0.85) with multi-layered depth shadows and specular top-edge rim. `@references/03-detailed-style-definition/color-systems/adaptive-light-dark-inversion`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=hairline, adjacency_mode=tonal_step)`, `@references/03-detailed-style-definition/surfaces-and-elevation/multi-layer-ambient-shadow`, `@references/03-detailed-style-definition/surfaces-and-elevation/concentric-corner-radius-nesting`. |
| **Face Relations** | *Adjacent*: Boundary = `gap` (inter-pane breathing room between sibling panes) and `overlap` (panes float over the ambient backdrop, edged by a top-edge specular `rule`). Difference = `step` (luminance and elevation step across depth tiers $z_0 < z_1 < z_2$). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = ambient backdrop by area, with elevated panes carrying focal content. Depth order = higher depth-tier panes ($z_2$) sit above lower panes ($z_1$) and the backdrop ($z_0$), reinforced by blur and shadow spread. Echo, Balance: Not specified. |

## Formula & Procedural Algorithm
- **Concentric Radius & Elevation**: For a pane at depth tier $k \in \{1, 2, 3\}$, blur radius $\sigma_k = 12 \cdot k\text{ px}$ and shadow spread $s_k = 8 \cdot 2^{k-1}\text{ px}$.
```text
function render_floating_pane(box, depth_tier, pad = 16, base_R = 16, radius_scale = 1.25):
  R_outer = base_R * radius_scale
  R_inner = max(0, R_outer - pad)
  blur_px = 12 * depth_tier
  shadow_y = 8 * (2 ** (depth_tier - 1))
  draw_translucent_surface(box, radius = R_outer, backdrop_blur = blur_px, shadow_y = shadow_y)
  draw_specular_edge(box, edge = "top", stroke_px = 1, alpha = 0.28)
  return R_inner
```

## Grounded References & Standards
- **James J. Gibson (1979)**, *The Ecological Approach to Visual Perception* (occlusion, depth cues, and surface affordances).
- **W3C CSS Compositing and Blending Level 1** (alpha compositing and backdrop isolation).
