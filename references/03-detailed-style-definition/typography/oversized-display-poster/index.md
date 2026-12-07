# Typography: Oversized Display Poster

`@references/03-detailed-style-definition/typography/oversized-display-poster(vw_ratio=0.14, tracking_em=-0.045, leading=0.88)`

## Intent & Definition
Monumental, viewport-filling display typography where letterforms act as primary architectural and graphic mass. Uses negative tracking, ultra-tight leading, and optical-size-aware stroke contrast to create immediate focal dominance in hero sections, exhibition posters, and editorial covers.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `vw_ratio` | viewport ratio | $0.08 - 0.22$ | `0.14` | Target headline height relative to viewport width |
| `tracking_em` | em | $-0.060 - -0.020$ | `-0.045` | Tight negative letter-spacing to unify display mass |
| `leading` | unitless ratio | $0.82 - 0.98$ | `0.88` | Compressed line-height for multi-line display stacks |

## Formula & Procedural Algorithm
Given viewport width $W_v$, minimum size $f_{\min}$, and maximum size $f_{\max}$:

$$f_{\text{display}} = \min\!\left(f_{\max},\ \max\!\left(f_{\min},\ W_v \cdot r_{\text{vw}}\right)\right)$$

```text
function style_oversized_poster(vw_px, r_vw = 0.14, f_min = 48, f_max = 220):
  size = clamp(vw_px * r_vw, f_min, f_max)
  tracking = -0.045 if size >= 96 else -0.025
  leading = 0.88 if size >= 96 else 0.96
  return { size_px: round(size, 1), tracking_em: tracking, leading: leading }
```

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design* (scale contrast and poster hierarchy).
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (negative tracking at display sizes).
