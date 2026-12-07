# Color System: Neoclassical Triadic Primary

`@references/03-detailed-style-definition/color-systems/neoclassical-triadic-primary(red_hue=25, yellow_hue=92, blue_hue=258)`

## Intent & Definition
Anchors an architectural grid in pure white, light-gray, and black structural planes punctuated by disciplined primary blocks—red, yellow, and blue—balanced by area so no single primary overwhelms the neutral canvas.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `red_hue` | degrees ($^\circ$) | $20\text{–}32$ | `25` | Primary architectural red hue |
| `yellow_hue` | degrees ($^\circ$) | $85\text{–}98$ | `92` | Primary architectural yellow hue |
| `blue_hue` | degrees ($^\circ$) | $248\text{–}266$ | `258` | Primary architectural blue hue |

## Formula & Procedural Algorithm
Primary blocks occupy $\le 25\%$ of total viewport area, scaled inversely with their perceptual lightness and chroma to equalize visual weight:
$$\sum_{i \in \{R, Y, B\}} A_i \le 0.25, \qquad C_R \approx 0.23,\; C_Y \approx 0.19,\; C_B \approx 0.21$$

```text
function build_neoclassical_triadic(h_r = 25, h_y = 92, h_b = 258):
  canvas = oklch(0.98, 0.004, 90)
  grid_line = oklch(0.12, 0.004, 90)
  primary_red = oklch(0.54, 0.23, h_r)
  primary_yellow = oklch(0.86, 0.19, h_y)
  primary_blue = oklch(0.45, 0.21, h_b)
  return { canvas: canvas, grid: grid_line, red: primary_red, yellow: primary_yellow, blue: primary_blue }
```

## Grounded References & Standards
- **Classical Color-Wheel Triad Theory**, primary triad spatial balance on achromatic grounds.
- **W3C**, *WCAG 2.2* (ensuring dark ink on yellow $L \ge 0.84$ and white ink on deep blue $L \le 0.46$).
- **Björn Ottosson (2020)**, *Oklab / OKLCH* lightness-calibrated primary blocks.
