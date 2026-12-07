# Color System: Underground Woodblock Mineral Ink

`@references/03-detailed-style-definition/color-systems/underground-woodblock-mineral-ink(paper_lightness=0.92, chroma_cap=0.14)`

## Intent & Definition
Combines sumi-charcoal linework and warm aged mulberry paper with muted mineral pigments (vermilion earth, indigo slate, ochre, moss) for tactile woodblock-inspired editorial and narrative interfaces.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `paper_lightness` | OKLCH $L$ | $0.88\text{–}0.95$ | `0.92` | Warm handmade paper lightness |
| `chroma_cap` | OKLCH $C$ | $0.08\text{–}0.16$ | `0.14` | Maximum mineral pigment chroma |

## Formula & Procedural Algorithm
Mineral pigments are chroma-capped below synthetic neon thresholds and mixed with warm paper reflectance:
$$C_{\text{mineral}} \le C_{\max} = 0.14, \qquad L_{\text{sumi}} \in [0.14, 0.18], \qquad L_{\text{paper}} \in [0.88, 0.95]$$

```text
function build_woodblock_mineral(L_paper = 0.92, C_cap = 0.14):
  paper = oklch(L_paper, 0.022, 85)
  sumi_ink = oklch(0.16, 0.010, 75)
  mineral_red = oklch(0.52, min(0.14, C_cap), 28)
  indigo = oklch(0.36, min(0.11, C_cap), 255)
  ochre = oklch(0.72, min(0.12, C_cap), 78)
  return { paper: paper, ink: sumi_ink, red: mineral_red, indigo: indigo, ochre: ochre }
```

## Grounded References & Standards
- **CIE / Munsell Color System**, low-to-medium chroma natural earth and mineral pigment gamut.
- **ISO 12647-2**, *Uncoated / Natural Stock Ink Absorption* (muted shadow density $L \ge 0.14$).
- **Andrew Somers / Myndex**, *APCA* dark-ink on warm-paper reading contrast ($|L^c| \ge 85$).
