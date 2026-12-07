# Motion & Interaction: CRT Scanline Flicker Pulse

`@references/04-page-and-asset-production/motion-and-interaction/crt-scanline-flicker-pulse(scanline overlay, phosphor flicker, luminance safety)`

## Intent & Definition
Simulates cathode-ray tube phosphor persistence and horizontal scanline sweeps over a visual container using a composite-only repeating-gradient overlay and bounded low-amplitude opacity modulation that stays strictly within photosensitive safety thresholds.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `scanline_pitch_px` | `float` | `4.0` | Vertical spacing between alternating scanline bands in pixels. |
| `flicker_amplitude` | `float` | `0.06` | Peak-to-peak opacity modulation depth (kept $\le 0.08$ for visual comfort). |
| `sweep_period_s` | `float` | `6.0` | Duration of one vertical refresh roll-bar sweep in seconds. |
| `pulse_freq_hz` | `float` | `1.5` | Subtle luminance oscillation frequency in hertz (strictly $< 3\text{ Hz}$). |

## Formula & Procedural Algorithm
Overlay opacity combines a slow sub-threshold sinusoidal pulse with a moving vertical refresh band $y_s(t) = (t / T_{\text{sweep}}) \bmod 1$: $\alpha(t) = \alpha_0 + \frac{\Delta \alpha}{2} \sin(2\pi f_{\text{pulse}} t)$, enforcing $f_{\text{pulse}} < 3\text{ Hz}$ and $\Delta \alpha \le 0.08$.

```text
render pointer-events-none overlay with repeating horizontal scanlines at scanline_pitch_px
if prefers_reduced_motion:
  render static low-opacity scanline texture with zero flicker or sweep
else:
  modulate overlay opacity smoothly between (base - flicker_amplitude/2) and (base + flicker_amplitude/2) at pulse_freq_hz < 3 Hz
  translate subtle refresh highlight bar vertically over sweep_period_s
```

## Grounded References & Standards
- WCAG 2.2 Success Criterion 2.3.1 (Three Flashes or Below Threshold — keeping modulation below $3\text{ Hz}$ and low contrast delta).
- W3C CSS Compositing and Blending Level 1 (`mix-blend-mode`, `pointer-events: none`).
