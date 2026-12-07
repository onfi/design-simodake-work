# Color System: Warm Vintage Teak Mustard

`@references/03-detailed-style-definition/color-systems/warm-vintage-teak-mustard(teak_hue=44, mustard_hue=82, cream_lightness=0.94)`

## Intent & Definition
Grounds interfaces in warm cream, roasted teak brown, and muted mustard-ochre with olive-sage secondary accents to evoke mid-century tactile warmth and analog industrial print.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `teak_hue` | degrees ($^\circ$) | $36\text{–}54$ | `44` | Deep roasted teak wood/ink hue |
| `mustard_hue` | degrees ($^\circ$) | $76\text{–}90$ | `82` | Warm mustard-ochre accent hue |
| `cream_lightness` | OKLCH $L$ | $0.90\text{–}0.96$ | `0.94` | Warm cream paper surface lightness |

## Formula & Procedural Algorithm
All hues cluster in the warm yellow-orange quadrant ($h \in [36^\circ, 130^\circ]$) with moderate chroma ($C \le 0.14$) and strong lightness separation between cream surfaces and teak ink:
$$h \in [36^\circ, 130^\circ], \qquad C \le 0.14, \qquad L_{\text{cream}} - L_{\text{teak}} \ge 0.66$$

```text
function build_vintage_teak_mustard(h_teak = 44, h_mustard = 82, L_cream = 0.94):
  cream_bg = oklch(L_cream, 0.025, h_mustard)
  teak_ink = oklch(0.24, 0.055, h_teak)
  mustard = oklch(0.74, 0.135, h_mustard)
  olive_sage = oklch(0.58, 0.075, 125)
  return { bg: cream_bg, ink: teak_ink, primary: mustard, secondary: olive_sage }
```

## Grounded References & Standards
- **CIE / Munsell Color System**, warm analogous yellow-red/yellow-green earth gamut.
- **W3C**, *WCAG 2.2* (teak ink $L \le 0.25$ on cream $L \ge 0.92$ provides $\text{CR} \ge 10:1$).
- **Andrew Somers / Myndex**, *APCA* warm-surface body text contrast ($|L^c| \ge 85$).
