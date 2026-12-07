# Style Deep-Dive: Maximalism (Mixed Media)

`@references/02-rough-visual-competition/styles/maximalism-mixed-media(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.15, Radius: 8px, Border: 2px, Shadow: 16px, Chroma: 0.24, TypeRatio: 1.414, Media: 0.70, Motion: 0.60)`
- **Color**: Triadic or Tetradic high-chroma schemes ($C \ge 0.20$) anchored by 1 dominant background ground to prevent total chaos.
- **Hierarchy**: Compensate for low whitespace ($0.15$) by boosting scale contrast ($r \ge 1.414$) and isolating primary CTAs in high-contrast containers.

- Even in maximalist layouts, keep global navigation ($n \le 7$, Hick-Hyman) and primary CTAs instantly recognizable with APCA $|L^c| \ge 75$.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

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
