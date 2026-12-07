# Style Deep-Dive: Wa-Modern & Tategaki (和モダン・縦書き)

`@references/02-rough-visual-competition/styles/wa-modern-tategaki(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.48, Radius: 4px, Border: 1px lattice, Shadow: 0px, Chroma: 0.12, TypeRatio: 1.333, Media: 0.45, Motion: 0.20)`
- Fuses Japanese vertical writing (`vertical-rl`) for display headlines/navigation with generous *Ma* (active negative space), Mincho/serif typography, and traditional pigments (Sumi, Shu, Ai, Kaki). Ideal for hospitality, crafts, food, and cultural/editorial Japanese brands.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$1.5$ | `1.0` | Corner radius multiplier (restrained `0`–`4px`) |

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
