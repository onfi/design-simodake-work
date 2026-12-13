# Style Deep-Dive: Photography-Led (Cinematic / Editorial)

`@references/02-rough-visual-competition/styles/photography-led(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.35, Radius: 2px, Border: 0-1px, Shadow: 0, Chroma: 0.10, TypeRatio: 1.333, Media: 0.75, Motion: 0.25)`
- **Composition**: Align subject focal point $(f_x, f_y) \in [0,1]^2$ to Rule of Thirds ($1/3, 2/3$); orient human gaze vectors toward the primary headline/CTA.
- **Legibility**: Overlay directional gradient scrims ($\alpha \in [0.45, 0.75]$) behind any text-over-photo so APCA $|L^c| \ge 75$ holds across bright highlights.

- **Web**: Serve DPR-matched `AVIF`/`WebP` with explicit `aspect_ratio`.
- **Print**: Enforce $\text{PPI}_{\text{eff}} \ge 300\text{ ppi}$ and $3\text{ mm}$ bleed on full-bleed photos.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/high-contrast-apca-accessible`, `@references/03-detailed-style-definition/typography/editorial-serif-contrast`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes`, `@references/04-page-and-asset-production/layouts/full-bleed-editorial-hero`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#9c7a4c`, `sub=#1c1b18`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=dominant)` using an undivided full-bleed frame or `ortho` editorial regions (`2px` corners) aligned to Rule-of-Thirds focal coordinates; Visibility = `color-field edge` or `visible rule` (`0px`–`1px` border). Ratios via `@references/04-page-and-asset-production/layouts/full-bleed-editorial-hero`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`, or the Phase 4 partition catalog. |
| **Fill** | Dominant face is `photo` (DPR-matched high-resolution imagery); supporting overlay carries a directional `gradient` scrim (`alpha` $0.45\text{–}0.75$) and `type only` headline/CTA paired with `@references/03-detailed-style-definition/color-systems/high-contrast-apca-accessible`. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=photo_clip, edge_mode=none, adjacency_mode=strict_distinct)`. `solid field`, `pattern`: Not specified. |
| **Face Relations** | *Adjacent*: Boundary = `field edge` (full-bleed or `0px`–`1px` framed photo) and `overlap` (directional gradient scrim and headline/CTA over photo). Difference = `distinct` (scrimmed text contrast APCA $|L^c| \ge 75$ against photographic highlights). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = photography by area, with human gaze vectors orienting attention toward the primary headline/CTA. Echo, Balance: Not specified. Depth order = headline/CTA sits above the directional gradient scrim, which sits above the photograph. |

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
