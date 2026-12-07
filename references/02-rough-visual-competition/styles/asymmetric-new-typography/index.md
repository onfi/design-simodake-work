# Style Deep-Dive: Asymmetric New Typography

`@references/02-rough-visual-competition/styles/asymmetric-new-typography(contrast_floor=78, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.40, Radius: 0px, Border: 1.5px solid, Shadow: 0px, Chroma: 0.16, TypeRatio: 1.500, Media: 0.25, Motion: 0.20)`
- Functionalist asymmetric hierarchy driven by sans-serif clarity, thick directional rule bars, flush-left modular alignment, and high-contrast typographic scale jumps.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/geometric-sans-constructivist`, `@references/03-detailed-style-definition/spacing-and-grid-systems/asymmetric-golden-silver-grid`, `@references/04-page-and-asset-production/vectors/thick-geometric-rule-dividers`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `78` | Minimum luminance contrast for sans-serif hierarchy and directional rules |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (strictly `0px` functionalist geometry) |

## Formula & Procedural Algorithm
Asymmetric column division uses the DIN/silver ratio ($1 : \sqrt{2} \approx 1 : 1.414$) with flush-left alignment and weighted horizontal/vertical rule bars $w_{\text{rule}} \in \{1.5\text{ px}, 6\text{ px}, 12\text{ px}\}$:
$$C_{\text{minor}} : C_{\text{major}} = 1 : \sqrt{2}, \quad s_k = s_0 \cdot (1.500)^k$$

```text
function compose_new_typography_page(w, h):
  col_split = w / (1 + sqrt(2))
  draw_rule_bar(x = 0, y = h * 0.14, w = col_split, thickness = 8, color = "#111111")
  place_flush_left_block(x = col_split + 24, y = h * 0.14, scale_step = 3, font = "geometric-sans")
  draw_vertical_divider(x = col_split, y = h * 0.14, h = h * 0.72, thickness = 1.5)
  place_body_column(x = col_split + 24, y = h * 0.42, measure_ch = 58)
```

## Grounded References & Standards
- **Interwar Central European Functionalist Typography**, *Asymmetric Balance, Sans-Serif Clarity & Standard Paper Ratios*.
- **ISO 216 / DIN 476**, *$\sqrt{2}$ Aspect Ratio & Modular Scaling*.
