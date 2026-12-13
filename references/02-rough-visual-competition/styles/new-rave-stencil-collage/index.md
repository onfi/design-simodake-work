# Style Deep-Dive: New Rave Stencil Collage

`@references/02-rough-visual-competition/styles/new-rave-stencil-collage(contrast_floor=78, radius_scale=0.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.16, Radius: 0px, Border: 2px dashed, Shadow: 0, Chroma: 0.36, TypeRatio: 1.500, Media: 0.60, Motion: 0.68)`
- **Concept & Tone**: High-voltage underground flyer and club-poster aesthetic driven by blacklight-fluorescent inks, torn ransom-cutout typography, stencil spray masks, and kinetic hazard-stripe framing.
- **Color & Polarity**: Deep UV blacklight void (`oklch(0.10 0.02 285)`) with ultra-high-chroma neon lime (`oklch(0.89 0.26 132)`), hot acid pink (`oklch(0.67 0.29 345)`), and electric violet (`oklch(0.58 0.28 300)`).
- **Typography**: *Ransom Cutout Mixed Font* and *Brutalist Experimental Display* colliding with bold stencil caps and warning-strip tickers.
- **Companion Techniques**: `@references/03-detailed-style-definition/color-systems/neon-rave-blacklight-contrast`, `@references/03-detailed-style-definition/typography/ransom-cutout-mixed-font`, `@references/03-detailed-style-definition/surfaces-and-elevation/silkscreen-rough-ink-bleed-surface`, `@references/04-page-and-asset-production/layouts/dada-anti-grid-cutout-layout`, `@references/04-page-and-asset-production/vectors/barcode-and-warning-hazard-stripes`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#ff2a9d`, `sub=#00e5ff`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $68$–$105$ | `78` | Minimum luminance contrast for neon stencil ink on blacklight void |
| `radius_scale` | multiplier | $0.0$–$0.8$ | `0.0` | Corner radius multiplier (torn-paper `0px` edges by default) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `nest` + `strip` (torn ransom-cutout tiles and diagonal hazard-stripe bands over a blacklight void): `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=nest, partition_mode=dominant)`, `@references/04-page-and-asset-production/layouts/dada-anti-grid-cutout-layout`. Visibility: `visible rule` (`2px` dashed borders and hazard-stripe framing). |
| **Fill** | Dominant face is `void` (deep UV blacklight void); supporting faces are `solid field` (ultra-high-chroma neon lime, acid pink, and electric violet tiles), `pattern` (diagonal hazard stripes and stencil spray grain), and `type only` (ransom cutout and stencil caps). `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=rule_hairline, adjacency_mode=strict_distinct)`, `@references/03-detailed-style-definition/color-systems/neon-rave-blacklight-contrast`. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (ransom glyphs and stencil masks layered over blacklight void and hazard strips); Difference = `distinct` (fluorescent neon foregrounds against deep UV void); Alternation = hazard stripes alternate neon and void bands, while ransom glyphs vary tilt and neon fill; Junction: Not specified. *Non-adjacent*: Dominance = deep UV void by area; Echo = fluorescent neon accents and stencil grain recur across the canvas; Balance: Not specified; Depth order = stencil grain and ransom tiles sit above the blacklight void. |

## Formula & Procedural Algorithm
Blacklight contrast boost factor $K_{\text{uv}}$ mapping fluorescent foreground luminance $L_f \ge 0.72$ against void $L_b \le 0.12$ with per-glyph ransom scale jitter $s_i \in [0.88, 1.18]$:
$$h_i = H_{\text{base}} \cdot s_i, \quad \theta_i \in [-6^\circ, +6^\circ]$$

```text
function render_new_rave_collage(headline, bg = oklch(0.10, 0.02, 285)):
  fill_void(bg)
  draw_hazard_strip(y = 0, angle = 45, color_a = oklch(0.89, 0.26, 132), color_b = bg)
  for glyph in headline:
    draw_ransom_glyph(glyph, scale = rand(0.88, 1.18), tilt = rand(-6, 6), bg = pick_neon())
  overlay_stencil_grain(alpha = 0.12)
```

## Grounded References & Standards
- **Underground Club Flyer & Street Stencil Traditions**, *Ransom Lettering & Blacklight Fluorescents*.
- **APCA High-Chroma Dark Polarity**, *Preventing Chromatic Vibration on Dark Grounds*.
