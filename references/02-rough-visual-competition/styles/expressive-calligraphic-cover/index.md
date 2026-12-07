# Style Deep-Dive: Expressive Calligraphic Cover

`@references/02-rough-visual-competition/styles/expressive-calligraphic-cover(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.42, Radius: 0px, Border: 1px hairline, Shadow: 0px, Chroma: 0.08, TypeRatio: 1.500, Media: 0.35, Motion: 0.20)`
- Editorial cover system centered on gestural, dry-brush calligraphic display lettering balanced against warm uncoated paper grain, generous negative space, and disciplined colophon typography.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/calligraphic-brush-cover-lettering`, `@references/03-detailed-style-definition/surfaces-and-elevation/paper-grain-and-tactile-noise`, `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum luminance contrast between sumi/carbon ink and paper ground |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (book and journal covers favor `0px`) |

## Formula & Procedural Algorithm
Variable brush-stroke width $w(t)$ governed by stroke velocity $v(t)$ and bristle pressure $p(t)$:
$$w(t) = w_{\min} + (w_{\max} - w_{\min}) \cdot \frac{p(t)}{1 + k_v \|v(t)\|}$$

```text
function render_calligraphic_cover(title_strokes, subtitle, paper_tone):
  fill_paper_ground(color = paper_tone, noise_opacity = 0.06)
  for stroke in title_strokes:
    for sample (x, y, pressure, velocity) in stroke:
      w = lerp(2, 28, pressure / (1 + 0.04 * velocity))
      draw_dry_brush_dab(x, y, width = w, ink = oklch(0.16, 0.01, 60))
  place_colophon_footer(subtitle, align = "baseline-grid", contrast_floor = 75)
```

## Grounded References & Standards
- **East Asian & Modernist Book-Cover Calligraphy**, *Stroke-Velocity Weight Modulation & Negative Space*.
- **Uncoated Editorial Paper Typography**, *Ink Absorption & Tactile Surface Contrast*.
