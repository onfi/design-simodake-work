# Style Deep-Dive: Minimalism

`@references/02-rough-visual-competition/styles/minimalism(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.55, Radius: 4px, Border: 0-1px, Shadow: 0, Chroma: 0.04, TypeRatio: 1.250, Media: 0.25, Motion: 0.15)`
- **Color & Polarity**: Achromatic or near-achromatic ground (`oklch(0.99 0.002 h0)` or `oklch(0.13 0.002 h0)`) + single restrained accent ($5\%$ area). Body APCA $|L^c| \ge 85$.
- **Typography**: Clean *Neo-Grotesque* or *Humanist Sans*; hierarchy driven strictly by scale ($r = 1.250$) and weight (`700` vs `400`), never decorative badges.
- **Spatial Rhythm**: Macro section cadence $p_{\text{section}} \in [64, 128]\text{ px}$; cards rely on Gestalt proximity ($d_{\text{intra}} \le 0.5\,d_{\text{inter}}$) and hairline `1px` dividers rather than heavy boxes.

- **Salience**: Enforce $W(L_1) \ge 1.5\,W(L_2) \ge 2.25\,W(L_3)$ through scale and whitespace isolation.
- **Print**: Uncoated matte paper stock, generous outer margins ($\ge 20\text{ mm}$), pure black $(0,0,0,100)$ text.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Formula & Procedural Algorithm
```text
function render_minimal_section(canvas_W, items, pad_section = 96, gap = 24):
  content_W = min(1040, canvas_W - 64)
  x0 = (canvas_W - content_W) / 2
  y = pad_section
  for item in items:
    assert item.salience_ratio >= 1.5 or item.is_leaf
    draw_flat_surface(x0, y, content_W, item.h, bg = oklch(0.99, 0.002, h0), border = 0)
    y += item.h + gap
```
- **Line-Length Cap**: $\le 65\text{ ch}$ (Latin) / $\le 40\text{ chars}$ (CJK) centered inside `Center` primitive.

## Grounded References & Standards
- **Dieter Rams**, *Ten Principles for Good Design* ("Less, but better").
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (proportional scale & measure).
