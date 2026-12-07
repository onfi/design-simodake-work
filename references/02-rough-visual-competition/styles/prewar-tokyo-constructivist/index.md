# Style Deep-Dive: Prewar Tokyo Constructivist

`@references/02-rough-visual-competition/styles/prewar-tokyo-constructivist(contrast_floor=78, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.26, Radius: 0px, Border: 2px solid, Shadow: 0px, Chroma: 0.22, TypeRatio: 1.500, Media: 0.35, Motion: 0.40)`
- Early twentieth-century East Asian avant-garde synthesis pairing vertical CJK display lettering and hand-cut geometric woodblock/stencil textures with constructivist diagonal tension and mineral-red ink.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/japanese-vertical-tategaki`, `@references/03-detailed-style-definition/color-systems/underground-woodblock-mineral-ink`, `@references/03-detailed-style-definition/surfaces-and-elevation/multi-plate-misregistered-overprint`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `78` | Minimum luminance contrast for vertical CJK glyphs and overprint planes |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (woodblock-cut `0px` edges favored) |

## Formula & Procedural Algorithm
Dual-axis tension combines vertical `tategaki` columns ($\theta_{\text{col}} = 90^\circ$) with diagonal constructivist bars ($\theta_{\text{bar}} = 32^\circ$) and deliberate multi-plate ink misregistration $(\Delta x, \Delta y) \in [1.5\text{ px}, 3.5\text{ px}]$:
$$I_{\text{overprint}}(x, y) = I_{\text{sumi}}(x, y) \otimes I_{\text{vermilion}}(x + \Delta x, y + \Delta y)$$

```text
function render_prewar_constructivist(w, h, misreg_px = 2.5):
  fill_pulp_ground(oklch(0.91, 0.03, 82))
  draw_diagonal_bar(angle = 32, color = oklch(0.54, 0.22, 24), offset = (misreg_px, misreg_px))
  draw_vertical_tategaki(text = "VERTICAL_TITLE", x = w * 0.78, y = h * 0.12, weight = 900)
  apply_woodblock_grain(intensity = 0.18)
```

## Grounded References & Standards
- **1920s–1930s Japanese Avant-Garde Graphic Design**, *Tategaki Constructivism & Relief-Print Overprint*.
- **W3C CSS Writing Modes Level 3**, *Vertical Right-to-Left (`vertical-rl`) Layout Mechanics*.
