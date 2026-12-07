# Optical Corrections & Gestalt Mechanics (One-Shot Production Guide)

> **Usage Note**: Optical correction rules are one-shot craft guides applied during logo drawing, not `@references/<phase>/<category>/<technique>` state directives.

## 1. Optical Corrections (Overriding Pure Math)
- **Overshoot**: Extend curved apexes (circles, `O`, `A`) by $\delta_{\text{overshoot}} \in [1.5\%, 3.0\%]$ past flat baselines/cap-heights so curved forms appear equal in height to square forms.
- **Horizontal vs. Vertical Stroke Weight**: Compensate horizontal strokes by $\approx 85\%$–$92\%$ of vertical stroke width ($w_h \approx 0.88\,w_v$) because horizontal bars appear optically heavier.
- **Optical Centering**: Shift top-heavy or asymmetric marks upward by $\Delta y \approx -0.03\,H$ from the mathematical center so they do not appear to sink.

## 2. Gestalt Perception in Marks
- **Figure-Ground (Negative Space)**: Carve secondary meaning into negative space (e.g., hidden directional cues) to increase memorability.
- **Closure & Proximity**: Omit redundant boundary segments where viewer closure completes the silhouette cleanly.

$$H_{\text{circle}} = H_{\text{square}} \cdot (1 + 2\,\delta_{\text{overshoot}}), \quad \delta_{\text{overshoot}} \in [0.015, 0.030]$$

```text
function apply_optical_corrections(mark, cap_H):
  if mark.has_curved_apex:
    mark.height = cap_H * 1.025   // +2.5% optical overshoot
  mark.h_stroke = mark.v_stroke * 0.88
  mark.center_y -= 0.03 * cap_H   // Upward optical balance
  return mark
```

## Grounded References & Standards
- **Max Wertheimer / Kurt Koffka**, *Gestalt Psychology* (Figure-Ground, Closure, Proximity).
- **Josef Albers & Paul Rand**, optical vs. mathematical geometry in visual identity.
