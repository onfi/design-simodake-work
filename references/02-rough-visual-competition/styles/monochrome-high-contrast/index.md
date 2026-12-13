# Style Deep-Dive: Monochrome High-Contrast

`@references/02-rough-visual-competition/styles/monochrome-high-contrast(contrast_floor=90, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.44, Radius: 0px, Border: 1px, Shadow: 0px, Chroma: 0.00, TypeRatio: 1.500, Media: 0.40, Motion: 0.25)`
- Strict adherence to pure black, white, and neutral grays ($C = 0$) for ground, type and icons, with photographs either greyscale or left in colour, punctuated by dramatic typographic scale jumps and subtle surface grain. Ideal for architecture, luxury fashion, photography portfolios, and stark minimalist statements.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/monochromatic-achromatic`, `@references/03-detailed-style-definition/color-systems/high-contrast-apca-accessible`, `@references/03-detailed-style-definition/typography/oversized-display-poster`, `@references/03-detailed-style-definition/typography/neo-grotesque-system`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes`, `@references/03-detailed-style-definition/surfaces-and-elevation/flat-hairline-border-system`, `@references/04-page-and-asset-production/layouts/kinetic-type-poster-hero`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#ffffff`, `sub=#7f7f7f`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $75$–$106$ | `90` | High-contrast monochrome luminance floor |
| `radius_scale` | multiplier | $0.0$–$1.5$ | `1.0` | Corner radius multiplier (`0px` default) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=undivided)`; in five measured first screens, all five use horizontal and vertical directions only, and the plane is mostly not visibly divided: type and pictures are placed on one ground by alignment (four of five) or on one full-screen photograph (one). Visibility = `invisible`, with a `visible rule` in two of five (one full-width hairline; one thin frame plus a heavier box around a single item) and `gap` between pictures in two. Measured containers have square corners and no shadow in all five. Type-led first screens via `@references/04-page-and-asset-production/layouts/kinetic-type-poster-hero`; module placement via `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`. |
| **Fill** | Dominant face = `void` white ground carrying `type only` (white is the largest field in four of five, share $0.48\text{–}1.00$) or one full-screen greyscale `photo` (one of five). A dark ground appears in none of the five. Type, icons and ground are achromatic in all five; chromatic colour enters only through colour photographs (two of five) and one small red accent of about $2\text{–}3\%$ of the area (one of five); two screens are fully achromatic. Surface grain: Not specified. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=none, adjacency_mode=strict_distinct)`, toned by `@references/03-detailed-style-definition/color-systems/monochromatic-achromatic`. |
| **Face Relations** | *Adjacent*: Boundary = `field edge`; `rule` in two of five; `gap` of ground between pictures in two; `overlap` only as type set directly on a photograph (one). Difference = `distinct` at the extreme of the lightness range on type-only screens (boundary-weighted mean $\Delta L \approx 0.57\text{–}0.72$, with about nine tenths of boundary length at $0.3$ or more, in two of five); screens with photographs measure $0.25\text{–}0.29$. Alternation, Junction: Not specified. *Non-adjacent*: Dominance = the ground by area, and the largest, darkest type by tone (three of five); a display size several times the small text appears in two of five. Balance = `asymmetric counterweight` in all five, with mirror symmetry in none. Echo = solid and outline versions of one letter style side by side (one of five). Depth order = type above photograph (one work). |

## Formula & Procedural Algorithm
Zero-chroma lightness polarity and dramatic display-to-body ratio:
$$C = 0, \quad |L^c| \ge 90, \quad \frac{f_{\text{display}}}{f_{\text{body}}} \ge 3.0$$

```text
function render_monochrome_section(bg_is_dark, display_text, body_text):
  bg = oklch(0.08, 0, 0) if bg_is_dark else oklch(0.98, 0, 0)
  fg = oklch(0.98, 0, 0) if bg_is_dark else oklch(0.08, 0, 0)
  draw_rect(0, 0, W, H, fill = bg)
  draw_text(display_text, color = fg, scale = 3.2)
  draw_text(body_text, color = fg, scale = 1.0)
```

## Grounded References & Standards
- **Awwwards & CSS Design Awards (2024–2026)**, *Monochrome & High-Contrast Minimalism*.
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 90$ polar contrast).
- **Measured sample of five first screens of live sites of architecture offices, fashion houses and a design studio (captured at a fixed desktop viewport)**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid, computed border widths, corner radii and shadows of containers*.
