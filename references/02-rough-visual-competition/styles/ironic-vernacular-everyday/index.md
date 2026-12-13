# Style Deep-Dive: Ironic Vernacular & Everyday Ephemera

`@references/02-rough-visual-competition/styles/ironic-vernacular-everyday(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.34, Radius: 2px, Border: 1px solid, Shadow: 0, Chroma: 0.12, TypeRatio: 1.250, Media: 0.48, Motion: 0.15)`
- **Concept & Tone**: Deadpan appropriation of everyday vernacular artifacts—diner menus, shipping labels, hardware-store receipts, municipal signage, and telephone-directory listings—elevated through razor-sharp editorial irony and disciplined typographic contrast.
- **Color & Polarity**: Uncoated newsprint/manila stock (`oklch(0.95 0.018 85)`) or a tinted stock (buff, yellow, pale green at low chroma) paired with one stamped carbon ink (`oklch(0.16 0.01 250)`); a second ink is confined to a stamp or small emblem (violet, blue, or rubber-stamp crimson `oklch(0.55 0.22 25)`) at about $1\%$ of the area.
- **Typography**: Straight-faced *Neo-Grotesque* and *Typewriter Monospace* mixed with unpretentious display sans, tabular price/index columns, and deadpan parenthetical subheads.
- **Companion Techniques**: `@references/03-detailed-style-definition/typography/neo-grotesque-system`, `@references/04-page-and-asset-production/vectors/rubber-stamp-and-seal-motif`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#e02b20`, `sub=#ffd600`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $60$–$105$ | `75` | Minimum luminance contrast for stamped ink on uncoated stock |
| `radius_scale` | multiplier | $0.0$–$1.5$ | `1.0` | Corner radius multiplier applied to ticket/tag borders |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`, with an edge `strip` in some: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho)`; in seven measured everyday printed pieces, all seven are axis-aligned. Four divide the sheet with drawn rules or boxes (visibility = `visible rule`), two divide it by alignment and blank lines alone (`invisible`), and two run a narrow strip of small cells or sideways type along one edge. Dotted leaders between label and value appear in none of the seven; values sit in a right-hand column set by spacing. Ratios via `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`. |
| **Fill** | `type only` on one sheet of stock in six of seven: the paper covers $0.66\text{–}0.89$ of the area and all else is line-like. The stock is white or off-white in two and tinted (buff, yellow, pale yellow-green; chroma $0.06\text{–}0.09$) in four. One near-black ink in six of seven; a second ink occurs only as a stamp or small emblem (violet or blue, about $1\%$ of area). One piece, a menu cover, instead uses a saturated `solid field` with an inset `photo`. `gradient`, `pattern`: none observed. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=hairline, adjacency_mode=shared_unified)`, with stock and ink from `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`. |
| **Face Relations** | *Adjacent*: Boundary = `rule` (four of seven) or none beyond alignment (two of seven); `overlap` only where a stamp is struck over the text, a few degrees off the horizontal (two of seven). Difference = `shared`: ruled faces keep the one paper ground; ink against paper is strong (boundary-weighted mean $\Delta L \approx 0.34\text{–}0.77$ in five of the six type sheets). Junction = `T-stop` where a short rule ends on a longer one (two works), closed boxes in two. Alternation: Not specified. *Non-adjacent*: Dominance = the largest type, a serial number in two of seven and the issuer's name in the rest. Balance = mass centred (centroid within $0.10$ of centre in all seven), centred headings over aligned columns. Echo: Not specified. Depth order = the stamp above the printed text (two of two). |

## Formula & Procedural Algorithm
Vernacular ticket/receipt proportion uses a narrow column width $W_c$ in which the value $w_b$ sits in a right-hand column; the gap after the item label $w_a$ is left blank or, optionally, filled by a dotted leader $L_{\text{dot}}$:
$$N_{\text{dots}} = \left\lfloor \frac{W_c - (w_a + w_b + 2g)}{w_{\text{dot}}} \right\rfloor$$

```text
function render_vernacular_ephemera(canvas_W, col_W = 360, pad = 20, use_leaders = false):
  draw_uncoated_stock(bg = oklch(0.95, 0.018, 85))
  draw_rule_box(w = col_W, stroke = 1, color = oklch(0.16, 0.01, 250), radius = 2)
  for row in item_rows:
    dots = compute_leader_dots(col_W - 2 * pad, row.label_w, row.val_w) if use_leaders else blank_gap   // default: blank gap
    draw_row(row.label, dots, row.value, font = "tabular-mono")
  stamp_seal(angle_deg = -6, color = oklch(0.55, 0.22, 25), over_text = true)   // the only second ink
```

## Grounded References & Standards
- **Vernacular Graphic Design & Ephemera Studies**, *Utilitarian Print Artifacts & Deadpan Typographic Irony*.
- **WCAG 2.2 / APCA Contrast Standards**, *Legibility of Low-Luster Paper and High-Ink Contrast*.
- **Measured sample of seven everyday printed pieces (a menu cover, two till receipts, three transit tickets, a directory advertising page; 1906–2016) from an open image repository**, *colour fields by area, hue and lightness distribution, line-like share per field, edge-direction spectrum, lightness difference across field boundaries, mass centroid*.
