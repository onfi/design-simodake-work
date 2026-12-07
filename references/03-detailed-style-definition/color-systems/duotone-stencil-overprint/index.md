# Color System: Duotone Stencil Overprint

`@references/03-detailed-style-definition/color-systems/duotone-stencil-overprint(hue_a=15, hue_b=235, multiply_alpha=0.85)`

## Intent & Definition
Restricts the entire chromatic vocabulary to two high-contrast spot inks plus a paper ground, using subtractive-style multiply overprinting to generate a third composite tone where layers intersect.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `hue_a` | degrees ($^\circ$) | $0\text{–}360$ | `15` | Primary spot ink hue |
| `hue_b` | degrees ($^\circ$) | $0\text{–}360$ | `235` | Secondary spot ink hue |
| `multiply_alpha` | ratio | $0.50\text{–}1.00$ | `0.85` | Overprint ink density factor |

## Formula & Procedural Algorithm
Overprint blending approximates subtractive ink absorption in linear RGB via channel-wise multiplication:
$$C_{\text{overprint}} = C_A \odot C_B$$

```text
function build_duotone_overprint(h_a = 15, h_b = 235):
  paper = oklch(0.96, 0.01, 80)
  ink_a = oklch(0.58, 0.22, h_a)
  ink_b = oklch(0.45, 0.19, h_b)
  overprint = multiply_blend(ink_a, ink_b)
  return { paper: paper, ink_a: ink_a, ink_b: ink_b, overprint: overprint }
```

## Grounded References & Standards
- **ISO 12647-2**, *Graphic technology — Process control for offset printing* (spot ink overprinting).
- **Porter-Duff (1984)**, *Compositing Digital Images* (`multiply` blend operator).
- **Björn Ottosson (2020)**, *Oklab / OKLCH* spot hue separation.
