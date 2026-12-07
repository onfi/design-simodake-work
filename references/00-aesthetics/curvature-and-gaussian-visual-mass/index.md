# Curvature Continuity ($G^2$) & Gaussian Visual Mass

`@references/00-aesthetics/curvature-and-gaussian-visual-mass(superellipse_n=3.4, blur_sigma=0.08)`

## Intent & Definition
Combines **$G^2$ curvature continuity** (Lamé superellipses and clothoids that eliminate $G^1$ corner pinches) with **Gaussian-blurred visual mass** (the digital squint test) and **Processing Fluency**. Use this to ensure curves feel effortlessly organic and that the visual center of mass $(\bar{x}, \bar{y})$ sits within $\pm 3\%$ of the optical center $(0.50W, 0.485H)$.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `superellipse_n` | exponent | $[2.6, 4.5]$ | `3.4` | Lamé superellipse exponent for smooth $G^2$-like corners |
| `blur_sigma` | ratio of $W$ | $[0.06, 0.12]$ | `0.08` | Gaussian blur radius for digital squint visual-mass test |

## Formula & Procedural Algorithm
Lamé superellipse and Gaussian-weighted center of visual mass:
$$\left|\frac{x}{a}\right|^n + \left|\frac{y}{b}\right|^n = 1, \quad w(x,y) = (1 - L_{\text{oklch}}) + 0.35\,C_{\text{oklch}}$$

```text
function verify_curvature_and_mass(svg_mark, W = 64, sigma_ratio = 0.08):
  blurred = gaussian_blur(rasterize(svg_mark), sigma = sigma_ratio * W)
  com_x, com_y = compute_center_of_mass(blurred)
  assert abs(com_x - 0.50 * W) <= 0.03 * W and abs(com_y - 0.485 * W) <= 0.03 * W
  return { com_x, com_y }
```

## Grounded References & Standards
- **Gabriel Lamé (1818)**, *Superellipse* & **Leonhard Euler / Marie Alfred Cornu**, *Clothoid*.
- **Rolf Reber, Norbert Schwarz & Piotr Winkielman (2004, *PSPR*)**, *Processing Fluency and Aesthetic Pleasure*.
