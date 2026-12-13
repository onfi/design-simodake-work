# Style Deep-Dive: New Wave Eclectic Sleeve

`@references/02-rough-visual-competition/styles/new-wave-eclectic-sleeve(contrast_floor=72, radius_scale=0.5)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.28, Radius: 0px, Border: 2px solid, Shadow: 4px hard, Chroma: 0.30, TypeRatio: 1.414, Media: 0.55, Motion: 0.28)`
- **Concept & Tone**: Post-punk and early-eighties eclectic record-sleeve composition that collides geometric modernism with stepped baselines, tilted photographic crops, patterned rules, and discordant spot-color accents.
- **Color & Polarity**: Chalky off-white or matte charcoal ground (`oklch(0.93 0.012 90)` or `oklch(0.18 0.015 260)`) punctuated by electric cyan (`oklch(0.72 0.17 210)`), acid lime (`oklch(0.82 0.21 128)`), and magenta spot ink (`oklch(0.62 0.25 345)`).
- **Typography**: *Stepped and Tilted Baseline* display lettering paired with tracked-out uppercase sans-serif micro-captions and diagonal rule bands.
- **Companion Techniques**: `@references/03-detailed-style-definition/typography/stepped-and-tilted-baseline-type`, `@references/03-detailed-style-definition/spacing-and-grid-systems/square-jacket-band-partition-grid`, `@references/03-detailed-style-definition/color-systems/pastel-postmodern-clash`, `@references/03-detailed-style-definition/surfaces-and-elevation/hard-offset-brutalist-shadow`, `@references/04-page-and-asset-production/layouts/sleeve-square-obi-band-layout`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#0038a8`, `sub=#ec008c`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $60$–$100$ | `72` | Minimum luminance contrast for tilted display and tracklist text |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `0.5` | Corner radius multiplier (square sleeve cuts default near `0px`) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `strip` + `diag` (square jacket band partitions combined with tilted crops and stepped-baseline type): `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=strip, partition_mode=dominant)`; band partitions via `@references/03-detailed-style-definition/spacing-and-grid-systems/square-jacket-band-partition-grid` and `@references/04-page-and-asset-production/layouts/sleeve-square-obi-band-layout`. Visibility: `visible rule` (`2px` solid borders and diagonal rule bands). |
| **Fill** | Dominant face is `solid field` (chalky off-white or matte charcoal ground); supporting faces are `photo` (tilted photographic crops), `solid field` (electric cyan/lime/magenta spot bands), and `type only` (stepped-baseline display lettering). `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=rule_hairline, adjacency_mode=strict_distinct)`, `@references/03-detailed-style-definition/color-systems/pastel-postmodern-clash`. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (tilted crops and stepped tokens crossing bands) or `rule`; Difference = `distinct` (discordant spot-color accents against matte ground); Alternation = stepped-baseline tokens alternate vertical offset on even/odd steps; Junction: Not specified. *Non-adjacent*: Dominance = square sleeve ground by area; Echo = tilt angle repeats across photographic crop and stepped-baseline tokens; Balance = `asymmetric counterweight`; Depth order = tilted photo crops and stepped type sit above band partitions with hard shadows. |

## Formula & Procedural Algorithm
Stepped baseline offset $(x_i, y_i)$ for token $i$ with tilt angle $\theta \in [-12^\circ, 12^\circ]$ and vertical step $\Delta y$:
$$x_i = x_0 + i \cdot \Delta x \cos\theta, \quad y_i = y_0 + (-1)^i \Delta y + i \cdot \Delta x \sin\theta$$

```text
function render_eclectic_sleeve(size = 640, tilt_deg = -7):
  draw_square_frame(w = size, h = size, bg = oklch(0.93, 0.012, 90))
  draw_band_partition(y = 0.22 * size, h = 0.14 * size, fill = oklch(0.72, 0.17, 210))
  draw_tilted_crop_photo(angle = tilt_deg, border = 2)
  for idx, token in enumerate(headline_tokens):
    pos = stepped_baseline(idx, step_y = 10, angle = tilt_deg)
    draw_token(token, pos, tracking = 0.12)
```

## Grounded References & Standards
- **New Wave & Post-Punk Sleeve Architecture**, *Square Format Banding & Stepped Baselines*.
- **Postmodern Typographic Experimentation**, *Layered Rule Systems & Asymmetric Crops*.
