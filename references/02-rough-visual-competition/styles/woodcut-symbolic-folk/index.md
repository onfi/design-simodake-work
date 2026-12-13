# Style Deep-Dive: Woodcut Symbolic Folk

`@references/02-rough-visual-competition/styles/woodcut-symbolic-folk(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.28, Radius: 0px, Border: 2px rough, Shadow: 0px, Chroma: 0.14, TypeRatio: 1.414, Media: 0.55, Motion: 0.10)`
- Tactile relief-printmaking aesthetic rooted in hand-carved woodblocks, symbolic folkloric emblems, raw mineral pigments, and blind-embossed pulp paper substrates.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/surfaces-and-elevation/blind-emboss-and-raw-pulp-stock`, `@references/03-detailed-style-definition/color-systems/underground-woodblock-mineral-ink`, `@references/03-detailed-style-definition/typography/hand-scratched-jitter-title-type`, `@references/04-page-and-asset-production/layouts/mandala-radial-editorial-spread`, `@references/04-page-and-asset-production/vectors/rubber-stamp-and-seal-motif`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#cf3327`, `sub=#1e4582`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum ink-to-paper luminance contrast |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (woodblock plates favor `0px`) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `nest`, one framed picture field: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=nest)`; in seven measured prints, five enclose the picture in a drawn border (a patterned band in three, a plain line in two) and four add a lettered caption band inside the frame; two organise the field as a circle or concentric bands (`polar`). Inside the frame, edges run in all directions (edges within $10^\circ$ of horizontal or vertical carry $0.24\text{–}0.46$ of edge energy) and straight lines occur only in frames and caption bands. Visibility = `visible rule`: every form is bounded by a drawn dark contour in all seven. Frame, band, and concentric radial ratios via `@references/04-page-and-asset-production/canvas-partition-catalog` and `@references/04-page-and-asset-production/layouts/mandala-radial-editorial-spread`. |
| **Fill** | `solid field` patches inside dark contours (five of seven) or dark ink on bare paper alone (two of seven), with carved `pattern` — dots, hatching, stars, zigzags, floral repeats — on garments, grounds or borders in six of seven. Dark ink fields sit at lightness $0.21\text{–}0.36$ and paper at $0.85\text{–}0.99$; colour stays within a red-to-yellow hue band in four of the five coloured prints (chroma $0.05\text{–}0.18$), with blue and green joining in one. No field dominates in six of seven. `photo`, `gradient`: none observed. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=pattern_hatch, edge_mode=heavy_rule, adjacency_mode=strict_distinct)`, with inks from `@references/03-detailed-style-definition/color-systems/underground-woodblock-mineral-ink`. |
| **Face Relations** | *Adjacent*: Boundary = `rule` (the carved contour) in all seven; colour patches meet only across a contour; `overlap` between figures in two. Difference = `distinct`, dark against light (boundary-weighted mean $\Delta L \approx 0.25\text{–}0.45$, highest in the uncoloured and the most recent prints). Alternation = dark and light swap along border bands (two of seven). Junction: Not specified. *Non-adjacent*: Dominance = the central figure by size and position (six of seven). Balance = `symmetric` about the vertical axis in four of seven, a centred figure or group in two, `asymmetric counterweight` in one; the mass centroid lies within $0.07$ of centre in all seven. Echo = one small motif repeated around the main figure (four of seven). Depth order: Not specified. |

## Formula & Procedural Algorithm
Binary relief-carving threshold $\tau_{\text{carve}}$ modulated by paper-fiber noise $N_{\text{pulp}}(x, y)$:
$$M_{\text{ink}}(x, y) = \mathbb{I}\big(L(x, y) + \epsilon \cdot N_{\text{pulp}}(x, y) < \tau_{\text{carve}}\big)$$

```text
function render_woodcut_folk(plate, paper_stock, tau = 0.52):
  draw_pulp_substrate(tone = oklch(0.93, 0.03, 75), grain = 0.12)
  for pixel (x, y) in plate:
    carved = (plate.luminance(x, y) + 0.08 * pulp_noise(x, y)) < tau
    if carved:
      stamp_mineral_ink(x, y, color = oklch(0.22, 0.04, 40))
  for patch in colour_patches:                       // optional hand-colour layer: flat patches bounded by carved contours
    fill_inside_contour(patch, color = pick(hue_band = [30, 100], chroma_max = 0.18))
  draw_border_frame(pattern = "carved_band" or "line"); draw_caption_band(inside_frame = true)
  place_symbolic_seal(optional = true, ink = oklch(0.52, 0.20, 28))   // position not fixed
```

## Grounded References & Standards
- **Traditional Relief & Woodblock Printmaking**, *Carved Positive-Negative Contrast & Mineral Pigments*.
- **Tactile Paper Substrate Modeling**, *Simulating Uncoated Pulp Absorption & Edge Bleed*.
- **Measured sample of seven woodcut reproductions (popular prints from five regional traditions, 18th–21st century) from an open image repository**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, line-like share per field, mass centroid*.
