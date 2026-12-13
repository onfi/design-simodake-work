# Style Deep-Dive: Punk Ransom Collage

`@references/02-rough-visual-competition/styles/punk-ransom-collage(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.14, Radius: 0px, Border: 3px torn/taped, Shadow: 4px hard-offset, Chroma: 0.28, TypeRatio: 1.618, Media: 0.50, Motion: 0.35)`
- Confrontational cut-and-paste street aesthetic featuring mismatched ransom-note glyph blocks, high-contrast black-and-white halftone portraits, fluorescent spot accents, and torn-paper/safety-pin framing. Ideal for music releases, rebellious youth campaigns, and DIY cultural archives.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/monochrome-plus-single-signal`, `@references/03-detailed-style-definition/typography/ransom-cutout-mixed-font`, `@references/03-detailed-style-definition/surfaces-and-elevation/photocopy-xerox-high-contrast-grain`, `@references/03-detailed-style-definition/surfaces-and-elevation/cutout-sticker-die-cut-edge`, `@references/04-page-and-asset-production/layouts/dada-anti-grid-cutout-layout`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#f81596`, `sub=#fff200`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $60$–$105$ | `75` | Minimum luminance contrast for each cut-out glyph tile |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (torn/cut edges stay `0px`) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `nest` with `diag` (per-glyph tilted ransom tiles and torn-paper/halftone cutouts): `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=nest, partition_mode=dominant)`; placement via `@references/04-page-and-asset-production/layouts/dada-anti-grid-cutout-layout`. Visibility: `visible rule` (`3px` torn/taped borders with `4px` hard-offset shadow). |
| **Fill** | Dominant face is `photo` (high-contrast monochrome halftone portraits) and `solid field` (fluorescent spot-accented glyph tiles); supporting faces are `type only` (mismatched ransom-note letterforms). `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=photo_clip, edge_mode=rule_heavy, adjacency_mode=strict_distinct)`, `@references/03-detailed-style-definition/surfaces-and-elevation/photocopy-xerox-high-contrast-grain`, `@references/03-detailed-style-definition/color-systems/monochrome-plus-single-signal`. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (cutout glyph tiles and stickers layered over halftone portraits); Difference = `distinct` (high-contrast paired foreground/background per glyph tile); Alternation = adjacent glyph tiles vary font family, scale, and tilt angle; Junction: Not specified. *Non-adjacent*: Dominance = halftone portrait ground by area, with fluorescent spot tiles drawing focal attention; Echo, Balance: Not specified; Depth order = ransom glyph tiles and die-cut stickers sit above halftone imagery. |

## Formula & Procedural Algorithm
Per-glyph perturbation assigns bounded rotation $\theta_k$ and scale $s_k$ across mixed serif/sans/slab tiles while preserving reading order:
$$\theta_k \in [-8^\circ, +8^\circ], \quad s_k \in [0.88, 1.18], \quad |L^c|_{\text{tile}} \ge \text{contrast\_floor}$$

```text
function build_ransom_headline(text, palette):
  for k, ch in enumerate(text):
    if ch == " ": continue
    angle = pseudo_rand(k, -8, 8)
    scale = pseudo_rand(k, 0.88, 1.18)
    bg, fg = pick_high_contrast_pair(palette, k, min_apca = 75)
    render_glyph_tile(ch, angle = angle, scale = scale, bg = bg, fg = fg, radius = 0)
```

## Grounded References & Standards
- **DIY Street Zine & Collage Poster Traditions**, *Ransom-Note Typography & Halftone Defacement*.
- **W3C**, *WCAG 2.2 AA* (screen-reader `aria-label` intact over split-glyph DOM).
