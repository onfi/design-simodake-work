# Style Deep-Dive: Asymmetric New Typography

`@references/02-rough-visual-competition/styles/asymmetric-new-typography(contrast_floor=78, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.40, Radius: 0px, Border: 1.5px solid, Shadow: 0px, Chroma: 0.16, TypeRatio: 1.500, Media: 0.25, Motion: 0.20)`
- Functionalist asymmetric hierarchy driven by sans-serif clarity, high-contrast typographic scale jumps, and text groups hung from off-centre axes; thin rules and thick directional rule bars are optional (half of the measured works use none). The structure is axis-aligned, or the whole text set is tilted; a photograph may carry the type, and at most one chromatic hue joins the neutrals.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/geometric-sans-constructivist`, `@references/04-page-and-asset-production/vectors/thick-geometric-rule-dividers`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#d62828`, `sub=#111111`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `78` | Minimum luminance contrast for sans-serif hierarchy and directional rules |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (strictly `0px` functionalist geometry) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho` or `diag`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho)`. In six measured works, three are axis-aligned and two are oblique (text strips at shallow angles of about $5\text{–}20^\circ$; one large form at $55\text{–}60^\circ$, `cut_family=diag`); the sixth is a photograph carrying type. Drawn rules appear in three of six (`visible rule`: thin rules, with thick bars in two); the other three divide the plane by `color-field edge` only. One line of type turned $90^\circ$ occurs once. Type is sans-serif in five of six. Splits and axes via `@references/03-detailed-style-definition/spacing-and-grid-systems/asymmetric-golden-silver-grid` and `@references/04-page-and-asset-production/layouts/typophoto-asymmetric-spread`. |
| **Fill** | Flat `solid field` and `type only`: flat share $0.96\text{–}0.99$ in four of six. `photo` (monochrome photograph or photomontage) in three of six. The ground is light paper (two), a dark neutral (one), one saturated flat colour (two) or the photograph itself (one). At most one chromatic hue beside neutrals in five of six; it is a red in four of six, covering from $3\%$ to $36\%$ of the area. `gradient`, `pattern`: Not specified. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=none, adjacency_mode=strict_distinct)`, `@references/03-detailed-style-definition/color-systems/monochrome-plus-single-signal`. |
| **Face Relations** | *Adjacent*: Boundary = `field edge` (three of six), `rule` (two of six) or `overlap` (three of six, type or line art over a photograph or form). Difference = `distinct`; boundary-weighted mean $\Delta L \ge 0.32$ in the three works built from flat fields on paper or colour, lower where a photograph dominates. Junction = `T-stop` in both works with several rules. Alternation: none observed. *Non-adjacent*: Dominance = one word or numeral far larger than all other type (five of six). Echo = the accent hue recurs on separate text groups (three of six). Balance = `asymmetric counterweight` (five of six by eye; mass centroid stays within about $0.1$ of the centre, so the off-centre groups balance). Depth order = type and line art above the photograph (two of two). |

## Formula & Procedural Algorithm
Asymmetric column division uses the DIN/silver ratio ($1 : \sqrt{2} \approx 1 : 1.414$) with flush-left alignment and optional weighted horizontal/vertical rule bars $w_{\text{rule}} \in \{1.5\text{ px}, 6\text{ px}, 12\text{ px}\}$:
$$C_{\text{minor}} : C_{\text{major}} = 1 : \sqrt{2}, \quad s_k = s_0 \cdot (1.500)^k$$

```text
function compose_new_typography_page(w, h):
  col_split = w / (1 + sqrt(2))
  draw_rule_bar(x = 0, y = h * 0.14, w = col_split, thickness = 8, color = "#111111")   // optional; rules end on each other (T-stop), never cross
  place_flush_left_block(x = col_split + 24, y = h * 0.14, scale_step = 3, font = "geometric-sans")
  draw_vertical_divider(x = col_split, y = h * 0.14, h = h * 0.72, thickness = 1.5)
  place_body_column(x = col_split + 24, y = h * 0.42, measure_ch = 58)
```

## Grounded References & Standards
- **Interwar Central European Functionalist Typography**, *Asymmetric Balance, Sans-Serif Clarity & Standard Paper Ratios*.
- **ISO 216 / DIN 476**, *$\sqrt{2}$ Aspect Ratio & Modular Scaling*.
- **Measured sample of six printed pieces (1925–c.1935: card, prospectus, posters, advertisements) from an open image repository**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid*.
