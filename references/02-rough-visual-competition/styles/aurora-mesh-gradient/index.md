# Style Deep-Dive: Aurora & Mesh Gradient

`@references/02-rough-visual-competition/styles/aurora-mesh-gradient(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.40, Radius: 14px, Border: 1px translucent, Shadow: 24px glow, Chroma: 0.19, TypeRatio: 1.250, Media: 0.15, Motion: 0.55)`
- **Procedural Mesh Formula**: Place $k \in [3, 5]$ radial gradient emitters $(x_i, y_i, R_i, \text{oklch}(L_i, C_i, h_i))$ over a deep (`L=0.13`) or off-white (`L=0.98`) canvas with Gaussian diffusion $\sigma \ge 60\text{ px}$ and subtle film-grain noise ($\alpha \approx 0.03$) to prevent color banding.
- **Color Interpolation**: Always interpolate between analogous hues ($h_0 \pm 30^\circ$) in **OKLCH** (never sRGB) so midpoints stay luminous.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/atmospheric-mesh-gradient-stops`, `@references/03-detailed-style-definition/typography/neo-grotesque-system`, `@references/04-page-and-asset-production/layouts/full-bleed-editorial-hero`.
- Slow ambient phase drift ($T \in [10, 20]\text{ s}$) on GPU `transform` only; instant freeze under `reduced-motion`.
- Enforce local luminance contrast $|L^c| \ge 75$ over every mesh region.

- **Signature Colors (Main / Sub / Polarity)**: `main=#0070f3`, `sub=#10b981`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=undivided)`; undivided continuous canvas with `invisible` cuts, optionally carrying rounded containers with a `1px` translucent `visible rule`. Partition ratios via `@references/04-page-and-asset-production/layouts/full-bleed-editorial-hero`. |
| **Fill** | Dominant face = `gradient` (deep or off-white canvas layered with diffused radial emitters in analogous OKLCH hues and subtle film-grain noise); supporting faces = `type only` or translucent `solid field` surfaces with soft glow. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=gradient_directed, edge_mode=none, adjacency_mode=shared_unified)` and `@references/03-detailed-style-definition/color-systems/atmospheric-mesh-gradient-stops`. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (radial gradient emitters blend continuously with `invisible` boundaries; overlaid containers use a translucent `rule` or `gap`). Difference = `shared` (continuous analogous hue field) or `step` for overlaid surfaces. Alternation, Junction: Not specified. *Non-adjacent*: Dominance = continuous aurora mesh ground by area. Depth order = foreground type and translucent containers sit above the diffused mesh. Echo, Balance: Not specified. |

## Formula & Procedural Algorithm
```text
function render_aurora_mesh(W, H, h0, emitters = 4, blur_sigma = 80):
  fill_canvas(0, 0, W, H, color = oklch(0.13, 0.015, h0))
  for i in range(emitters):
    hue_i = (h0 + (i - 1.5) * 25) % 360
    draw_radial_gradient(cx_i, cy_i, R = 0.55 * W, color = oklch(0.62, 0.19, hue_i, 0.55))
  apply_gaussian_blur(sigma = blur_sigma)
  overlay_film_grain(alpha = 0.03)
```
- **Motion**: Drift emitter centers $(c_{x,i}, c_{y,i})$ over $T \in [10, 20]\text{ s}$; freeze when `reduced-motion` is active.

## Grounded References & Standards
- **Björn Ottosson (2020)**, *Oklab / OKLCH* hue-preserving gradient interpolation.
- **W3C**, *CSS Color Module Level 4* (`oklch()`).
