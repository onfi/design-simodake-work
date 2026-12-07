# Color System: OKLCH Perceptual Ramp

`@references/03-detailed-style-definition/color-systems/oklch-perceptual-ramp(hue=250, chroma_peak=0.22, steps=11)`

## Intent & Definition
Generates a perceptually uniform 11-step tonal ramp (`50–950`) in the OKLCH color space, where lightness $L$ and chroma $C$ are decoupled from hue $h$ so that adjacent steps maintain predictable perceived contrast and visual weight.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `hue` | degrees ($^\circ$) | $0\text{–}360$ | `250` | Base hue angle in OKLCH |
| `chroma_peak` | OKLCH $C$ | $0.00\text{–}0.37$ | `0.22` | Maximum chroma at mid-lightness |
| `steps` | integer | $5\text{–}15$ | `11` | Number of tonal stops (`50–950`) |

## Formula & Procedural Algorithm
Chroma is modulated by a sine envelope across lightness $L \in [0, 1]$ to prevent gamut clipping near white and black:
$$C(L) = C_{\text{peak}} \cdot \sin(\pi L)$$

```text
function generate_oklch_ramp(h0, C_peak = 0.22):
  L_steps = [0.97, 0.93, 0.87, 0.78, 0.68, 0.58, 0.50, 0.42, 0.32, 0.22, 0.14]
  ramp = []
  for L in L_steps:
    C = C_peak * sin(pi * L)
    ramp.append(oklch(L, C, h0))
  return ramp
```

## Grounded References & Standards
- **Björn Ottosson (2020)**, *A perceptual color space for image processing* (Oklab / OKLCH).
- **W3C**, *CSS Color Module Level 4* (`oklch()` perceptual color notation).
- **CIE 1976 / CIELAB**, perceptual lightness uniformity foundations.
