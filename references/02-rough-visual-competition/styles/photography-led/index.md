# Style Deep-Dive: Photography-Led (Cinematic / Editorial)

`@references/02-rough-visual-competition/styles/photography-led(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.35, Radius: 2px, Border: 0-1px, Shadow: 0, Chroma: 0.10, TypeRatio: 1.333, Media: 0.75, Motion: 0.25)`
- **Composition**: Align subject focal point $(f_x, f_y) \in [0,1]^2$ to Rule of Thirds ($1/3, 2/3$); orient human gaze vectors toward the primary headline/CTA.
- **Legibility**: Overlay directional gradient scrims ($\alpha \in [0.45, 0.75]$) behind any text-over-photo so APCA $|L^c| \ge 75$ holds across bright highlights.

- **Web**: Serve DPR-matched `AVIF`/`WebP` with explicit `aspect_ratio`.
- **Print**: Enforce $\text{PPI}_{\text{eff}} \ge 300\text{ ppi}$ and $3\text{ mm}$ bleed on full-bleed photos.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Formula & Procedural Algorithm
```text
function render_photo_hero(W, H, img, fx, fy, scrim_alpha = 0.60):
  draw_frame(W, H, img, focal_x = fx, focal_y = fy)
  draw_linear_scrim(0, 0, W, H, from = oklch(0.10, 0, 0, scrim_alpha), to = oklch(0.10, 0, 0, 0.0))
  assert apca_contrast(text_color, worst_case_scrim_bg) >= 75
```
- **Gaze Rule**: Orient human subject gaze vector $\vec{g}$ toward the primary headline/CTA.

## Grounded References & Standards
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ text-over-scrim).
- **ISO 12647-2** / **ISO 216** (print bleed & 300ppi resolution).
