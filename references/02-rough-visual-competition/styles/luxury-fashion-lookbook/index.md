# Style Deep-Dive: Luxury Fashion Lookbook

`@references/02-rough-visual-competition/styles/luxury-fashion-lookbook(contrast_floor=70, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.45, Radius: 0px, Border: 0px, Shadow: 0px, Chroma: 0.04, TypeRatio: 1.500, Media: 0.65, Motion: 0.30)`
- Full-bleed editorial photography paired with high-contrast Didone or transitional serifs, whisper-quiet captions, and deliberate, unhurried pacing. Designed for high-fashion lookbooks, atelier portfolios, and luxury editorial narratives.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/editorial-serif-contrast`, `@references/04-page-and-asset-production/motion-and-interaction/clip-path-mask-reveal`, `@references/00-layout-primitives/aspect-ratio-lock-box`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `70` | Minimum luminance contrast for editorial captions and overlays |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (lookbooks favor `0px` sharp frames) |

## Formula & Procedural Algorithm
Golden-ratio editorial plate scaling with caption baseline offset $y_{\text{cap}}$:
$$H_{\text{plate}} = W_{\text{plate}} \cdot \frac{4}{3}, \quad y_{\text{cap}} = H_{\text{plate}} + 16\text{ px}$$

```text
function render_lookbook_plate(w_plate, aspect = 0.75):
  h_plate = w_plate / aspect
  draw_full_bleed_image(w = w_plate, h = h_plate, radius = 0)
  draw_didone_title(y = h_plate + 16, tracking = "+0.04em")
  draw_micro_caption(y = h_plate + 48, opacity = 0.72)
```

## Grounded References & Standards
- **Editorial Lookbook & Print Monograph Standards**, *Full-Bleed Plate & Margin Proportions*.
- **WCAG 2.2 / APCA**, *Contrast Overlays on Photographic Media*.
