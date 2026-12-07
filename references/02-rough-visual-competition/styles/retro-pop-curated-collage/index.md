# Style Deep-Dive: Retro Pop Curated Collage

`@references/02-rough-visual-competition/styles/retro-pop-curated-collage(contrast_floor=72, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.26, Radius: 6px, Border: 2px solid, Shadow: 4px hard, Chroma: 0.28, TypeRatio: 1.333, Media: 0.62, Motion: 0.32)`
- **Concept & Tone**: Mid-century and seventies pop-culture archival collage pairing warm mustard, teak, and avocado palettes with halftone cutouts, geometric squiggle accents, and curated magazine-scrap layering.
- **Color & Polarity**: Warm cream paper (`oklch(0.94 0.025 85)`) with vintage teak (`oklch(0.42 0.09 55)`), mustard ochre (`oklch(0.76 0.16 82)`), burnt tangerine (`oklch(0.64 0.20 42)`), and espresso ink (`oklch(0.20 0.03 50)`).
- **Typography**: Playful *Humanist Warm* display serifs or rounded pop sans-serifs paired with clean editorial captions and stamped archival tags.
- **Companion Techniques**: `@references/03-detailed-style-definition/color-systems/warm-vintage-teak-mustard`, `@references/04-page-and-asset-production/vectors/halftone-dot-gradient-pattern`, `@references/04-page-and-asset-production/vectors/memphis-squiggle-confetti-pattern`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $60$–$100$ | `72` | Minimum luminance contrast for espresso ink on warm cream/mustard |
| `radius_scale` | multiplier | $0.0$–$1.8$ | `1.0` | Corner radius multiplier for cutout cards and retro badges |

## Formula & Procedural Algorithm
Layered cutout depth $z_k$ with alternating rotation $\phi_k \in [-4^\circ, +4^\circ]$ and hard-edge offset shadow $(s_x, s_y) = (4\text{ px}, 4\text{ px})$:
$$T_k(x, y) = R(\phi_k)\begin{bmatrix} x \\ y \end{bmatrix} + \begin{bmatrix} \Delta x_k \\ \Delta y_k \end{bmatrix}$$

```text
function render_retro_collage(items, bg = oklch(0.94, 0.025, 85)):
  draw_paper_texture(bg, grain = 0.06)
  for k, item in enumerate(items):
    angle = (k % 2 == 0 ? -3 : 3)
    draw_hard_shadow(item.rect, dx = 4, dy = 4, color = oklch(0.20, 0.03, 50))
    draw_cutout_card(item, rotate = angle, border = 2, halftone_overlay = true)
```

## Grounded References & Standards
- **Mid-Century Pop & Editorial Collage**, *Halftone Screen Printing & Warm Analog Palettes*.
- **Tactile Paper-Cut Hierarchy**, *Hard Drop Shadows & Alternating Card Angles*.
