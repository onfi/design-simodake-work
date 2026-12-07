# Style Deep-Dive: Ironic Vernacular & Everyday Ephemera

`@references/02-rough-visual-competition/styles/ironic-vernacular-everyday(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.34, Radius: 2px, Border: 1px solid, Shadow: 0, Chroma: 0.24, TypeRatio: 1.250, Media: 0.48, Motion: 0.15)`
- **Concept & Tone**: Deadpan appropriation of everyday vernacular artifacts—diner menus, shipping labels, hardware-store receipts, municipal signage, and telephone-directory listings—elevated through razor-sharp editorial irony and disciplined typographic contrast.
- **Color & Polarity**: Uncoated newsprint/manila stock (`oklch(0.95 0.018 85)`) paired with stamped carbon ink (`oklch(0.16 0.01 250)`) and utilitarian primary signal inks (rubber-stamp crimson `oklch(0.55 0.22 25)`, caution yellow `oklch(0.84 0.17 92)`).
- **Typography**: Straight-faced *Neo-Grotesque* and *Typewriter Monospace* mixed with unpretentious display sans, tabular price/index columns, and deadpan parenthetical subheads.
- **Companion Techniques**: `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`, `@references/03-detailed-style-definition/typography/neo-grotesque-system`, `@references/04-page-and-asset-production/vectors/rubber-stamp-and-seal-motif`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $60$–$105$ | `75` | Minimum luminance contrast for stamped ink on uncoated stock |
| `radius_scale` | multiplier | $0.0$–$1.5$ | `1.0` | Corner radius multiplier applied to ticket/tag borders |

## Formula & Procedural Algorithm
Vernacular ticket/receipt proportion uses a narrow column width $W_c$ with dotted leader alignment $L_{\text{dot}}$ between item label $w_a$ and tabular value $w_b$:
$$N_{\text{dots}} = \left\lfloor \frac{W_c - (w_a + w_b + 2g)}{w_{\text{dot}}} \right\rfloor$$

```text
function render_vernacular_ephemera(canvas_W, col_W = 360, pad = 20):
  draw_uncoated_stock(bg = oklch(0.95, 0.018, 85))
  draw_rule_box(w = col_W, stroke = 1, color = oklch(0.16, 0.01, 250), radius = 2)
  for row in item_rows:
    dots = compute_leader_dots(col_W - 2 * pad, row.label_w, row.val_w)
    draw_row(row.label, dots, row.value, font = "tabular-mono")
  stamp_seal(angle_deg = -6, color = oklch(0.55, 0.22, 25))
```

## Grounded References & Standards
- **Vernacular Graphic Design & Ephemera Studies**, *Utilitarian Print Artifacts & Deadpan Typographic Irony*.
- **WCAG 2.2 / APCA Contrast Standards**, *Legibility of Low-Luster Paper and High-Ink Contrast*.
