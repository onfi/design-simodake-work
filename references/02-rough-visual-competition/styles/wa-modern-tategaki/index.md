# Style Deep-Dive: Wa-Modern & Tategaki (和モダン・縦書き)

`@references/02-rough-visual-competition/styles/wa-modern-tategaki(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.48, Radius: 4px, Border: 1px lattice, Shadow: 0px, Chroma: 0.12, TypeRatio: 1.333, Media: 0.45, Motion: 0.20)`
- Fuses Japanese vertical writing (`vertical-rl`) for display headlines/navigation with generous *Ma* (active negative space), Mincho/serif typography, and traditional pigments (Sumi, Shu, Ai, Kaki). Ideal for hospitality, crafts, food, and cultural/editorial Japanese brands.
- **Recommended Phase 3/4 Companions**: `color-systems/japanese-traditional-wairo`, `typography/japanese-vertical-tategaki`, `surfaces-and-elevation/flat-hairline-border-system`, `layouts/orthogonal-modular-grids`

- **Signature Colors (Main / Sub / Polarity)**: `main=#1e4ca1`, `sub=#d92e28`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$1.5$ | `1.0` | Corner radius multiplier (restrained `0`–`4px`) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=dominant)`; orthogonal layout with restrained `0`–`4px` corners, `1px` lattice `visible rule`s or `invisible` cuts separating vertical-writing (`vertical-rl`) display columns from horizontal body blocks and generous *Ma* (active negative space). Partition ratios via Phase 4 `layouts/orthogonal-modular-grids`. |
| **Fill** | Dominant face = `void` (generous *Ma* negative space); supporting faces = `type only` (Mincho/serif vertical headlines and horizontal body copy) and `photo` or `solid field` accents in traditional pigments (Sumi, Shu, Ai, Kaki) via `color-systems/japanese-traditional-wairo`. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=hairline, adjacency_mode=shared_unified)`. |
| **Face Relations** | *Adjacent*: Boundary = `gap` (generous *Ma* negative space) or `rule` (`1px` lattice border). Difference = `shared` (typography sits on one ground field, accented by traditional pigments). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = active negative space (*Ma*) by area, with vertical Mincho display columns as focal anchor. Echo, Balance, Depth order: Not specified. |

## Formula & Procedural Algorithm
Vertical display measure cap ($N_{\text{chars}} \le 18$ per vertical column) with horizontal body fallback on narrow viewports:
$$N_{\text{vert\_chars}} \le 18, \quad W_{\text{horiz\_body}} \in [30, 40]\text{ CJK chars}$$

```text
function layout_wa_modern_hero(viewport_W, headline_jp, body_jp):
  if viewport_W >= 768:
    draw_vertical_rl(headline_jp, max_chars = 18, font = "Mincho")
  else:
    draw_horizontal_tb(headline_jp, max_chars = 24, font = "Mincho")
  draw_horizontal_tb(body_jp, measure_cjk = 36, leading = 1.75)
```

## Grounded References & Standards
- **SANKOU! / MUUUUU.ORG / I/O 3000**, *Japanese Wa-Modern & Tategaki* web design taxonomy.
- **W3C**, *Requirements for Japanese Text Layout (JLREQ)* & *CSS Writing Modes Level 3* (`vertical-rl`).
