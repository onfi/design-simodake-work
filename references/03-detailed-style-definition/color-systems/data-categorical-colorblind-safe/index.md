# Color System: Data Categorical Colorblind-Safe

`@references/03-detailed-style-definition/color-systems/data-categorical-colorblind-safe(categories=6, min_delta_e=18)`

## Intent & Definition
Constructs an $N$-category data visualization palette whose colors remain perceptually distinct under deuteranopia, protanopia, and tritanopia by separating both hue and OKLCH lightness $L$.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `categories` | integer | $3\text{–}8$ | `6` | Number of distinct categorical series |
| `min_delta_e` | Oklab $\Delta E$ | $12\text{–}25$ | `18` | Minimum perceptual distance under CVD simulation |

## Formula & Procedural Algorithm
Every pair $(c_i, c_j)$ must maintain minimum perceptual distance $\Delta E_{\text{Oklab}}$ both in trichromatic vision and under Brettel/Machado color-vision deficiency (CVD) projection $P_{\text{cvd}}$:
$$\min_{i \ne j} \Delta E_{\text{Oklab}}(P_{\text{cvd}}(c_i), P_{\text{cvd}}(c_j)) \ge \Delta E_{\min}$$

```text
function build_cvd_safe_categorical(n = 6):
  # Blue, Orange, Teal, Vermilion, Purple, Amber
  seeds = [
    oklch(0.55, 0.16, 250), oklch(0.72, 0.17, 65),
    oklch(0.62, 0.13, 185), oklch(0.58, 0.20, 28),
    oklch(0.52, 0.18, 305), oklch(0.82, 0.15, 90)
  ]
  return seeds[0:n]
```

## Grounded References & Standards
- **Okabe & Ito (2008)**, *Color Universal Design (CUD)* categorical palette principles.
- **Machado, Oliveira, Fernandes (2009)**, *A Physiologically-based Model for Simulation of Color Vision Deficiency*.
- **W3C**, *WCAG 2.2* (SC 1.4.1 Use of Color, SC 1.4.11 Non-text Contrast).
