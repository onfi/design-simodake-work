# Color System: Monochrome Plus Single Signal

`@references/03-detailed-style-definition/color-systems/monochrome-plus-single-signal(signal_hue=145, signal_chroma=0.22, dark_mode=false)`

## Intent & Definition
Strips 95%+ of the interface to a strict achromatic grayscale ramp ($C = 0$) and injects exactly one high-chroma signal hue reserved solely for primary actions, live status indicators, or critical focus states.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `signal_hue` | degrees ($^\circ$) | $0\text{–}360$ | `145` | Single reserved signal hue |
| `signal_chroma` | OKLCH $C$ | $0.16\text{–}0.28$ | `0.22` | Signal accent chroma |
| `dark_mode` | boolean | `true \| false` | `false` | Polarity of the achromatic base |

## Formula & Procedural Algorithm
Every neutral surface and text token has zero chroma ($C = 0$), maximizing the attentional pop-out of the sole chromatic token ($C_{\text{signal}} \ge 0.18$):
$$C_{\text{neutral}} = 0, \qquad A_{\text{signal}} \le 0.05, \qquad \Delta C = C_{\text{signal}} - C_{\text{neutral}} \ge 0.18$$

```text
function build_monochrome_single_signal(h_sig = 145, C_sig = 0.22, dark = false):
  bg = dark ? oklch(0.12, 0, 0) : oklch(0.98, 0, 0)
  surface = dark ? oklch(0.17, 0, 0) : oklch(0.94, 0, 0)
  ink = dark ? oklch(0.95, 0, 0) : oklch(0.14, 0, 0)
  signal = oklch(dark ? 0.70 : 0.56, C_sig, h_sig)
  return { bg: bg, surface: surface, ink: ink, signal: signal }
```

## Grounded References & Standards
- **Treisman Feature Integration Theory**, pre-attentive chromatic singleton pop-out in achromatic fields.
- **W3C**, *WCAG 2.2* (SC 1.4.1 Use of Color — pairing signal hue with shape/text labels for accessibility).
- **CIE / Oklab**, true neutral achromatic axis ($a = 0, b = 0$).
