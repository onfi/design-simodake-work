# Style Deep-Dive: Japanese Editorial Grid

`@references/02-rough-visual-competition/styles/japanese-editorial-grid(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.48, Radius: 0px, Border: 1px hairline, Shadow: 0px, Chroma: 0.04, TypeRatio: 1.414, Media: 0.35, Motion: 0.15)`
- Asymmetric modular grids inspired by modern Japanese print editorial design, combining vertical writing-mode accents (`vertical-rl`), generous negative space (*ma*), crisp hairline rules, and disciplined typographic hierarchy.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/japanese-vertical-tategaki`, `@references/03-detailed-style-definition/surfaces-and-elevation/flat-hairline-border-system`, `@references/04-page-and-asset-production/motion-and-interaction/clip-path-mask-reveal`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum body and caption luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (editorial grids favor `0px`) |

## Formula & Procedural Algorithm
Asymmetric column-to-margin ratio with *ma* negative space allocation $S_{\text{ma}}$ and vertical rail width $W_{\text{vert}}$:
$$W_{\text{content}} = W_{\text{page}} \cdot (1 - S_{\text{ma}}) - W_{\text{vert}}, \quad r_{\text{corner}} = 0\text{ px}$$

```text
function layout_japanese_editorial(page_w, s_ma = 0.48, w_vert = 48):
  margin_outer = page_w * (s_ma * 0.5)
  w_content = page_w - (2 * margin_outer) - w_vert
  place_vertical_rail(x = margin_outer, w = w_vert, writing_mode = "vertical-rl")
  place_hairline_rule(x = margin_outer + w_vert + 16, orientation = "vertical")
  place_main_grid(x = margin_outer + w_vert + 32, w = w_content, cols = 6, gap = 24)
```

## Grounded References & Standards
- **W3C CSS Writing Modes Level 3**, *Vertical Text Layout & Orthogonal Flows*.
- **Ikko Tanaka & Kenya Hara**, *Ma (Negative Space) & Asymmetric Editorial Composition Principles*.
