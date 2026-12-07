# Typography: Renaissance Old-Style Serif

`@references/03-detailed-style-definition/typography/renaissance-old-style-serif(measure_ch=64, leading_body=1.65, oldstyle_nums=true)`

## Intent & Definition
Classical bookish typography characterized by diagonal stress, bracketed serifs, and moderate stroke contrast. Optimized for sustained long-form reading with generous line height, old-style proportional numerals, true small caps, and ligature support.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `measure_ch` | characters | $55 - 72$ | `64` | Optimal prose line width in average characters |
| `leading_body` | unitless ratio | $1.50 - 1.80$ | `1.65` | Generous vertical rhythm for long-form reading |
| `oldstyle_nums` | boolean | `true` / `false` | `true` | Use lowercase-height proportional numerals in prose |

## Formula & Procedural Algorithm
Using Bringhurst's classical measure and leading proportions:

$$45\text{ ch} \le W_{\text{measure}} \le 75\text{ ch}, \qquad L_{\text{body}} \ge 1.50 \cdot f_0$$

```text
function style_renaissance_serif(n, f0 = 18, r = 1.250):
  size = round(f0 * (r ** n), 2)
  return {
    size_px: size,
    leading: 1.20 if n >= 2 else 1.65,
    measure_ch: 64,
    numeral_style: "oldstyle-nums",
    ligatures: "common-ligatures"
  }
```

## Grounded References & Standards
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (Renaissance/Old-Style proportions, 66 ch measure, old-style figures).
- **OpenType Specification**, Features `onum` (Oldstyle Figures), `smcp` (Small Caps), `liga` (Standard Ligatures).
