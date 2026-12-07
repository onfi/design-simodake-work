# Color System: Pastel Postmodern Clash

`@references/03-detailed-style-definition/color-systems/pastel-postmodern-clash(hue_a=345, hue_b=175, hue_c=82)`

## Intent & Definition
Juxtaposes unexpected, non-harmonic pastel hues (mint, bubblegum rose, buttercup, lavender) separated by irregular angular intervals alongside crisp black structural outlines for playful, eccentric postmodern layouts.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `hue_a` | degrees ($^\circ$) | $325\text{–}360$ | `345` | Pastel rose/coral hue |
| `hue_b` | degrees ($^\circ$) | $160\text{–}195$ | `175` | Pastel mint/aqua hue |
| `hue_c` | degrees ($^\circ$) | $70\text{–}95$ | `82` | Pastel buttercup/citron hue |

## Formula & Procedural Algorithm
Pastels maintain high lightness ($L \in [0.80, 0.90]$) and moderate-to-low chroma ($C \in [0.07, 0.12]$), while ink and structural rules drop to near-black ($L_{\text{ink}} \le 0.15$) to anchor the clashing fields:
$$L_{\text{pastel}} \in [0.80, 0.90], \qquad C_{\text{pastel}} \in [0.07, 0.12], \qquad L_{\text{ink}} \le 0.15$$

```text
function build_pastel_postmodern_clash(h_a = 345, h_b = 175, h_c = 82):
  rose = oklch(0.84, 0.10, h_a)
  mint = oklch(0.86, 0.09, h_b)
  butter = oklch(0.90, 0.11, h_c)
  lavender = oklch(0.83, 0.09, 295)
  structural_ink = oklch(0.14, 0.01, 280)
  return { rose: rose, mint: mint, butter: butter, lavender: lavender, ink: structural_ink }
```

## Grounded References & Standards
- **W3C**, *WCAG 2.2* (dark ink $L \le 0.15$ on $L \ge 0.80$ pastel fields guarantees $\text{CR} \ge 9.5:1$).
- **CIE / Oklab**, equal-lightness pastel field balancing across irregular hue intervals.
- **Postmodern Graphic Grid Systems**, high-contrast structural border containment of clashing pastel blocks.
