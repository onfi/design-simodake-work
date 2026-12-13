# Style Deep-Dive: Luxury Fashion Lookbook

`@references/02-rough-visual-competition/styles/luxury-fashion-lookbook(contrast_floor=70, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.45, Radius: 0px, Border: 0px, Shadow: 0px, Chroma: 0.04, TypeRatio: 1.500, Media: 0.65, Motion: 0.30)`
- Full-bleed editorial photography paired with high-contrast Didone or transitional serifs, whisper-quiet captions, and deliberate, unhurried pacing. Designed for high-fashion lookbooks, atelier portfolios, and luxury editorial narratives.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/monochromatic-achromatic`, `@references/03-detailed-style-definition/typography/editorial-serif-contrast`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes`, `@references/04-page-and-asset-production/layouts/full-bleed-editorial-hero`, `@references/04-page-and-asset-production/layouts/split-screen-sticky-hero`, `@references/04-page-and-asset-production/motion-and-interaction/clip-path-mask-reveal`, `@references/00-layout-primitives/aspect-ratio-lock-box`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#c19a6b`, `sub=#251f1c`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `70` | Minimum luminance contrast for editorial captions and overlays |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (lookbooks favor `0px` sharp frames) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`, vertical cuts only: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=undivided)`; in seven measured first screens, a photograph reaches both side edges in all seven: one photograph fills the screen in four, and two or three tall panels stand side by side in three. Visibility = `color-field edge`: side-by-side panels meet directly with no gap and no line in three of three, and no screen draws a rule. A band of ground for wordmark and navigation sits above the photograph in two of seven; in three the navigation sits on the photograph itself. Measured containers have no border, square corners and no shadow in all seven. Ratios via `@references/04-page-and-asset-production/layouts/full-bleed-editorial-hero` and, for paired panels, `@references/04-page-and-asset-production/layouts/split-screen-sticky-hero`. |
| **Fill** | Dominant face = `photo` in all seven; plain ground is at most about a quarter of the screen and near zero in four. Supporting face = `void` ground band carrying `type only` (two of seven). Chroma is low (near-grey pixels $0.51\text{–}1.00$ of the area; one photograph fully greyscale), and a single saturated garment of about $5\text{–}10\%$ of the area is the only strong colour in four of seven. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=photo_clip, edge_mode=none, adjacency_mode=strict_distinct)`. Colour system via `@references/03-detailed-style-definition/color-systems/monochromatic-achromatic`. |
| **Face Relations** | *Adjacent*: Boundary = `field edge` between side-by-side photographs and between ground band and photograph; `overlap` of type on the photograph in all seven; `rule` and `gap` in none. Difference = `distinct` by image content, with a small lightness step (boundary-weighted mean $\Delta L \approx 0.15\text{–}0.24$ in all seven). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = the photograph by area; type on it is small in six of seven and a title or caption beneath the photograph appears in none. Balance = `symmetric` (figure on the vertical centre, or panels of equal width) in six of seven. Echo = the same or a paired subject repeated across side-by-side panels (three of seven). Depth order = type above photograph in all seven. |

## Formula & Procedural Algorithm
Golden-ratio editorial plate scaling with the caption baseline $y_{\text{cap}}$ set on the plate, not beneath it:
$$H_{\text{plate}} = W_{\text{plate}} \cdot \frac{4}{3}, \quad y_{\text{cap}} = H_{\text{plate}} - 48\text{ px}$$

```text
function render_lookbook_plate(w_plate, aspect = 0.75):
  h_plate = w_plate / aspect
  draw_full_bleed_image(w = w_plate, h = h_plate, radius = 0)
  draw_didone_title(y = h_plate - 80, tracking = "+0.04em")   // type sits on the photograph
  draw_micro_caption(y = h_plate - 48, opacity = 0.72)
```

## Grounded References & Standards
- **Editorial Lookbook & Print Monograph Standards**, *Full-Bleed Plate & Margin Proportions*.
- **WCAG 2.2 / APCA**, *Contrast Overlays on Photographic Media*.
- **Measured sample of seven first screens of live sites of fashion labels (captured at a fixed desktop viewport)**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid, computed border widths, corner radii and shadows of containers*.
