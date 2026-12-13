# Style Deep-Dive: Theatrical High-Contrast Editorial

`@references/02-rough-visual-competition/styles/theatrical-high-contrast-editorial(contrast_floor=82, radius_scale=0.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.42, Radius: 0px, Border: 0px, Shadow: 0, Chroma: 0.26, TypeRatio: 1.618, Media: 0.65, Motion: 0.22)`
- **Concept & Tone**: Dramatic stage-lit editorial direction built on chiaroscuro photography, monumental scale jumps, sculptural serif/grotesque tension, and fearless negative space that frames subjects like theatrical prosceniums.
- **Color & Polarity**: Deep stage obsidian (`oklch(0.10 0.01 260)`) and crisp gallery ivory (`oklch(0.97 0.005 90)`) anchored by a single dramatic vermilion or crimson spotlight (`oklch(0.52 0.24 25)`).
- **Typography**: Monumental *Editorial Serif Contrast* or *Compressed Gothic* headlines at golden-ratio scale ($1.618$) against whisper-quiet tracked captions.
- **Companion Techniques**: `@references/03-detailed-style-definition/typography/editorial-serif-contrast`, `@references/03-detailed-style-definition/typography/oversized-display-poster`, `@references/03-detailed-style-definition/color-systems/monochrome-plus-single-signal`, `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes`, `@references/04-page-and-asset-production/layouts/full-bleed-editorial-hero`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#d42228`, `sub=#cfa242`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $70$–$105$ | `82` | Minimum luminance contrast for editorial display and body copy |
| `radius_scale` | multiplier | $0.0$–$0.5$ | `0.0` | Corner radius multiplier (razor-sharp `0px` stage framing) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`, often `undivided` (single stage void with asymmetric subject framing): `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=undivided)`; framing offsets via `@references/04-page-and-asset-production/layouts/full-bleed-editorial-hero`. Visibility: `invisible` (chiaroscuro figure-ground separation with sharp `0px` edges, plus a short accent rule). |
| **Fill** | Dominant face is `void` (deep stage obsidian) or `photo` (chiaroscuro plate); supporting faces are `type only` (monumental serif/grotesque headlines and tracked captions) and `solid field` (single crimson/vermilion spotlight accent). `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=none, adjacency_mode=strict_distinct)`, `@references/03-detailed-style-definition/color-systems/monochrome-plus-single-signal`. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (monumental headline overlaps the chiaroscuro plate) or `field edge`; Difference = `distinct` (high-contrast chiaroscuro separation); Alternation, Junction: Not specified. *Non-adjacent*: Dominance = stage void and chiaroscuro plate by area, with the crimson accent as sole chromatic signal; Balance = `asymmetric counterweight`; Echo: Not specified; Depth order = headline sits above photographic plate. |

## Formula & Procedural Algorithm
Chiaroscuro luminance ratio $R_{\text{stage}}$ between subject highlight $L_{\text{hi}}$ and stage void $L_{\text{lo}}$ with golden-ratio typographic scale $r = 1.618$:
$$R_{\text{stage}} = \frac{L_{\text{hi}} + 0.05}{L_{\text{lo}} + 0.05} \ge 12.0, \quad S_k = S_0 \cdot (1.618)^k$$

```text
function render_theatrical_editorial(viewport_W, viewport_H):
  fill_stage_void(color = oklch(0.10, 0.01, 260))
  draw_chiaroscuro_plate(x = 0.18 * viewport_W, contrast = 1.35, vignette = 0.65)
  draw_monumental_headline(size = base * 1.618^3, color = oklch(0.97, 0.005, 90), overlap = true)
  draw_crimson_rule(w = 64, h = 2, color = oklch(0.52, 0.24, 25))
```

## Grounded References & Standards
- **Chiaroscuro & Proscenium Stage Lighting**, *High-Contrast Figure-Ground Separation*.
- **Golden Ratio Editorial Typography**, *Monumental Scale Contrast & Asymmetric Framing*.
