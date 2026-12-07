# Style Deep-Dive: Spatial Floating Panes

`@references/02-rough-visual-competition/styles/spatial-floating-panes(contrast_floor=75, radius_scale=1.25)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.42, Radius: 20px, Border: 1px, Shadow: 0.35, Chroma: 0.08, TypeRatio: 1.250, Media: 0.40, Motion: 0.45)`
- **Color & Polarity**: Neutral ambient backdrop (`oklch(0.18 0.015 h0)` or `oklch(0.92 0.01 h0)`) with translucent elevated panes (`alpha = 0.72–0.85`), specular top-edge `1px` rim highlight, and soft multi-layered depth shadows. Body APCA $|L^c| \ge 75$.
- **Typography**: Clean *Neo-Grotesque* with generous tracking on elevated headers; hierarchy reinforced by z-plane separation ($z_0 < z_1 < z_2$) and scale ($r = 1.250$).
- **Spatial Rhythm**: Panes float with $16\text{–}24\text{ px}$ inter-pane breathing room; nested inner radii follow $R_{\text{inner}} = \max(0, R_{\text{outer}} - p_{\text{pad}})$.
- **Companion Techniques**: `@references/03-detailed-style-definition/surfaces-and-elevation/multi-layer-ambient-shadow`, `@references/03-detailed-style-definition/surfaces-and-elevation/concentric-corner-radius-nesting`, `@references/03-detailed-style-definition/surfaces-and-elevation/liquid-glass-specular-refraction`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | `60–95` | `75` | Minimum text-on-pane luminance contrast floor |
| `radius_scale` | multiplier | `0.5–2.0` | `1.25` | Multiplier applied to base pane corner radius |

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
