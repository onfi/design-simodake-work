# Style Deep-Dive: Woodcut Symbolic Folk

`@references/02-rough-visual-competition/styles/woodcut-symbolic-folk(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.28, Radius: 0px, Border: 2px rough, Shadow: 0px, Chroma: 0.14, TypeRatio: 1.414, Media: 0.55, Motion: 0.10)`
- Tactile relief-printmaking aesthetic rooted in hand-carved woodblocks, symbolic folkloric emblems, raw mineral pigments, and blind-embossed pulp paper substrates.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/underground-woodblock-mineral-ink`, `@references/03-detailed-style-definition/surfaces-and-elevation/blind-emboss-and-raw-pulp-stock`, `@references/04-page-and-asset-production/vectors/rubber-stamp-and-seal-motif`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum ink-to-paper luminance contrast |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (woodblock plates favor `0px`) |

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
  place_symbolic_seal(x = "right", y = "bottom", ink = oklch(0.52, 0.20, 28))
```

## Grounded References & Standards
- **Traditional Relief & Woodblock Printmaking**, *Carved Positive-Negative Contrast & Mineral Pigments*.
- **Tactile Paper Substrate Modeling**, *Simulating Uncoated Pulp Absorption & Edge Bleed*.
