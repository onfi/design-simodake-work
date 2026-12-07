# Logo: Monogram Interlocking Grid

`@references/03-detailed-style-definition/logos/monogram-interlocking-grid(letter_count=2, stroke_ratio=0.14, overlap_gap_px=3)`

## Intent & Definition
- Geometric monogram construction uniting 2–3 initial glyphs on a shared modular grid with clean interlocking over/under crossings.
- Maintains legibility down to $16\times 16\text{ px}$ favicon scale by enforcing minimum stroke-to-aperture ratios.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `letter_count` | count | $2$–$3$ | `2` | Number of interlocking initial glyphs |
| `stroke_ratio` | ratio | $0.10$–$0.22$ | `0.14` | Stroke thickness relative to bounding box height |
| `overlap_gap_px` | px | $2$–$6$ | `3` | Knockout gap where strokes cross |

## Formula & Procedural Algorithm
Minimum stroke width $w_{\text{stroke}}$ and crossing gap $g_{\text{cross}}$ scale with mark size $S$:
$$w_{\text{stroke}} = r_{\text{stroke}} \cdot S, \quad g_{\text{cross}} = \max(2,\; 0.25 \cdot w_{\text{stroke}})$$

```text
function build_interlocking_monogram(letters, S = 100, stroke_ratio = 0.14):
  w = S * stroke_ratio
  grid = create_modular_grid(S, unit = w)
  paths = snap_glyph_centerlines(letters, grid)
  return subtract_crossing_gaps(paths, gap = max(2, 0.25 * w))
```

## Grounded References & Standards
- **ISO 7001**, *Graphical Symbols — Visibility & Reduction Ratios*.
- **Paul Rand**, *Design, Form, and Chaos* (geometric reduction & monogram clarity).
