# Color System: Editorial Warm Paper & Ink

`@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink(paper_lightness=0.96, ink_lightness=0.17)`

## Intent & Definition
Optimizes long-form reading comfort by replacing stark `#FFFFFF` / `#000000` with warm newsprint/vellum paper ($L \approx 0.96$, $h \approx 85^\circ$) and deep charcoal-sepia ink ($L \approx 0.17$).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `paper_lightness` | OKLCH $L$ | $0.93\text{–}0.97$ | `0.96` | Warm paper ground lightness |
| `ink_lightness` | OKLCH $L$ | $0.14\text{–}0.22$ | `0.17` | Deep charcoal-sepia ink lightness |

## Formula & Procedural Algorithm
Reducing paper lightness to $0.96$ and adding a subtle warm chroma ($C = 0.012$) lowers glare while preserving $|L^c| \ge 85$ against charcoal ink:
$$|L^c(\text{ink}, \text{paper})| \ge 85, \qquad C_{\text{paper}} \in [0.008, 0.018]$$

```text
function build_editorial_paper_ink(h_warm = 85):
  paper = oklch(0.96, 0.012, h_warm)
  paper_alt = oklch(0.92, 0.016, h_warm)
  ink = oklch(0.17, 0.010, h_warm)
  crimson_rule = oklch(0.48, 0.18, 22)
  return { paper: paper, surface: paper_alt, ink: ink, accent: crimson_rule }
```

## Grounded References & Standards
- **ISO 12647-2**, *Graphic technology — Process control for offset printing* (uncoated paper white point).
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 85$ for sustained long-form reading).
- **Björn Ottosson (2020)**, *Oklab / OKLCH* warm-neutral chroma control.
