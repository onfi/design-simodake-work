# Color System: Vibrating Complementary Psyche

`@references/03-detailed-style-definition/color-systems/vibrating-complementary-psyche(hue_a=315, chroma=0.27, lightness=0.62)`

## Intent & Definition
Pairs high-chroma opposite hues at near-equal perceptual lightness ($|\Delta L| \le 0.04$) to induce simultaneous contrast and optical edge vibration for psychedelic poster graphics and expressive display headers, while reserving a neutral ground for readable body copy.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `hue_a` | degrees ($^\circ$) | $0\text{–}360$ | `315` | Primary vibrant hue |
| `chroma` | OKLCH $C$ | $0.20\text{–}0.32$ | `0.27` | Shared high-saturation chroma |
| `lightness` | OKLCH $L$ | $0.54\text{–}0.70$ | `0.62` | Equiluminant target lightness |

## Formula & Procedural Algorithm
Optical vibration peaks when two complementary hues ($h_B = (h_A + 180^\circ) \bmod 360^\circ$) share nearly identical perceptual lightness and high chroma:
$$|\Delta L| = |L_A - L_B| \le 0.04, \qquad \Delta h = 180^\circ, \qquad C_A, C_B \ge 0.22$$

```text
function build_vibrating_complementary(h_a = 315, C = 0.27, L = 0.62):
  h_b = (h_a + 180) mod 360
  tone_a = oklch(L, C, h_a)
  tone_b = oklch(L + 0.02, C * 0.96, h_b)
  dark_ground = oklch(0.13, 0.02, h_a)
  paper_ink = oklch(0.95, 0.01, h_b)
  return { ground: dark_ground, ink: paper_ink, tone_a: tone_a, tone_b: tone_b }
```

## Grounded References & Standards
- **CIE / Chevreul Simultaneous Contrast**, *Law of Simultaneous Contrast of Colors* (equiluminant complementary edge vibration).
- **Björn Ottosson (2020)**, *Oklab / OKLCH* perceptual lightness decoupling for equiluminant hue pairs.
- **W3C**, *WCAG 2.2* (restricting equiluminant vibration to decorative/display layers, keeping body text $\text{CR} \ge 4.5:1$).
