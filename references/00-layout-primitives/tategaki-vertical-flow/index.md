# Layout Primitive: Tategaki Vertical Flow

`@references/00-layout-primitives/tategaki-vertical-flow(measure_chars=24, line_height_em=1.85)`

## Intent & Definition
- Vertical right-to-left (`vertical-rl`) typographic flow primitive for Japanese editorial headers, pull quotes, and cultural storytelling bands.
- Enforces upright CJK punctuation, `tate-chu-yoko` for short 2-digit numerals, and clean horizontal fallback on narrow mobile viewports.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `measure_chars` | chars | $14$–$34$ | `24` | Column height in CJK full-width characters |
| `line_height_em` | em | $1.6$–$2.1$ | `1.85` | Vertical column-to-column line spacing |

## Formula & Procedural Algorithm
Vertical column height $H_{\text{col}}$ derives from character count $N_{\text{chars}}$ and font size $S_{\text{font}}$:
$$H_{\text{col}} = N_{\text{chars}} \cdot S_{\text{font}}, \quad W_{\text{block}} = N_{\text{lines}} \cdot (S_{\text{font}} \cdot L_{\text{height}})$$

```text
function render_tategaki_block(text, measure_chars = 24, font_px = 18):
  col_h = measure_chars * font_px
  draw_vertical_rl_box(max_height = col_h, line_height = 1.85)
  apply_tate_chu_yoko(text, max_digits = 2)
```

## Grounded References & Standards
- **W3C**, *CSS Writing Modes Level 3* (`vertical-rl`, `text-combine-upright`).
- **JIS X 4051**, *Formatting Rules for Japanese Documents*.
