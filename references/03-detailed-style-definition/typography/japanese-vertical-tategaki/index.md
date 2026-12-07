# Typography: Japanese Vertical Tategaki

`@references/03-detailed-style-definition/typography/japanese-vertical-tategaki(line_length_chars=32, line_gap_ratio=0.75, kinsoku_mode="strict")`

## Intent & Definition
Vertical right-to-left column typesetting (*tategaki*) for Japanese prose, editorial spreads, and cultural layouts. Enforces *kihon-hanmen* (basic page grid) alignment, *kinsoku shori* (line-start/line-end prohibition rules), *tate-chu-yoko* (upright horizontal numerals inside vertical columns), and *ruby* (*furigana*) interlinear annotations.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `line_length_chars` | characters (em) | $18 - 45$ | `32` | Column height in full-width *zenkaku* characters |
| `line_gap_ratio` | ratio ($\text{gyokan}$) | $0.50 - 1.00$ | `0.75` | Inter-column gap as a fraction of em-size |
| `kinsoku_mode` | enum | `strict` / `loose` | `strict` | Line-breaking prohibition strictness for *yakumono* |
| `tate_chu_yoko_max_digits` | integer | $1 - 3$ | `2` | Maximum digit count rotated upright within a vertical line |

## Formula & Procedural Algorithm
Given em-size $E$, column character count $N$, and line-gap ratio $g$:

$$H_{\text{col}} = N \cdot E, \qquad \Delta x_{\text{col}} = E \cdot (1 + g)$$

```text
function layout_tategaki_column(text, em_px = 16, N = 32, g = 0.75, max_tcy = 2):
  col_height = N * em_px
  col_step = em_px * (1 + g)
  tokens = segment_japanese_with_kinsoku(text, mode = "strict")
  for token in tokens:
    if is_numeric(token) and len(token) <= max_tcy:
      mark_upright_horizontal(token)
  return { writing_mode: "vertical-rl", col_height_px: col_height, col_step_px: col_step }
```

## Grounded References & Standards
- **W3C**, *JLREQ: Requirements for Japanese Text Layout* (*kihon-hanmen*, *kinsoku shori*, *tate-chu-yoko*).
- **JIS X 4051**, *Formatting Rules for Japanese Documents*.
