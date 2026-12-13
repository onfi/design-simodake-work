# Style Deep-Dive: Retro, Y2K & Pixel Revival

`@references/02-rough-visual-competition/styles/retro-y2k-pixel(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.25, Radius: 0-4px, Border: 2px beveled/solid, Shadow: 4px hard, Chroma: 0.20, TypeRatio: 1.250, Media: 0.45, Motion: 0.40)`
- **Surface Details**: Beveled window borders, dithered gradients, bitmap/monospace display accents, subtle CRT scanline or paper-grain overlays.
- Never mimic 1990s tiny $10\text{ px}$ bitmap text for body copy; keep body $\ge 15 - 16\text{ px}$ with APCA $|L^c| \ge 75$ and full responsive stacking on mobile.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/high-contrast-apca-accessible`, `@references/03-detailed-style-definition/typography/modular-bitmap-pixel-typeface`, `@references/03-detailed-style-definition/typography/technical-developer-mono`, `@references/03-detailed-style-definition/surfaces-and-elevation/retro-beveled-os-window-chrome`, `@references/03-detailed-style-definition/surfaces-and-elevation/hard-offset-brutalist-shadow`, `@references/04-page-and-asset-production/layouts/multi-window-desktop-canvas`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#018281`, `sub=#000080`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho` + `nest`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=dominant)` with `nest`ed rectangular application windows (`0px`–`4px` corners) and a top titlebar strip; Visibility = `visible rule` (`2px` beveled/solid window borders). Ratios via `@references/04-page-and-asset-production/layouts/multi-window-desktop-canvas`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`, or the Phase 4 partition catalog. |
| **Fill** | Dominant ground and window interiors carry `solid field` or dithered `gradient` fills; supporting surfaces carry `pattern` (subtle CRT scanline or paper-grain overlays) and `type only` monospace/bitmap display accents. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=bevel, adjacency_mode=strict_distinct)` with `@references/03-detailed-style-definition/color-systems/high-contrast-apca-accessible`. `photo`: Not specified. |
| **Face Relations** | *Adjacent*: Boundary = `rule` (`2px` beveled/solid border) and `overlap` (hard `4px` offset shadow or stacked windows). Difference = `distinct` between window titlebar/chrome and light window body. Alternation, Junction: Not specified. *Non-adjacent*: Dominance = light window body or ground by area; titlebar and beveled chrome mark interactive frames. Echo, Balance: Not specified. Depth order = foreground windows and `4px` hard offset shadows sit above the desktop ground. |

## Formula & Procedural Algorithm
```text
function render_retro_window(x, y, w, h, title, body_text):
  draw_rect(x, y, w, h, fill = oklch(0.92, 0.01, 90), border = 2, bevel = true)
  draw_titlebar(x, y, w, h = 28, title = title, font = "monospace")
  draw_body(body_text, font_size_min = 16, apca_min = 75)
```
- **Readability Guard**: Keep body copy $\ge 15 - 16\text{ px}$ with APCA $|L^c| \ge 75$; never use tiny $10\text{ px}$ bitmap text for prose.

## Grounded References & Standards
- **W3C**, *WCAG 2.2 AA* readable body scale & contrast.
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style*.
