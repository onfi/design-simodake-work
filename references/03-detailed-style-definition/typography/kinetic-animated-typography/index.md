# Typography: Kinetic & Animated Typography

`@references/03-detailed-style-definition/typography/kinetic-animated-typography(stagger_ms=35, duration_ms=420, reduced_motion="crossfade")`

## Intent & Definition
Time-based typographic motion where characters, words, or lines enter, morph, or respond to scroll and state transitions. Enforces GPU-composited transforms, strict `prefers-reduced-motion` fallbacks, and readable dwell times so motion reinforces hierarchy rather than obscuring text.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `stagger_ms` | milliseconds | $15 - 80$ | `35` | Per-unit (word or character) entrance delay |
| `duration_ms` | milliseconds | $200 - 800$ | `420` | Individual unit transition duration |
| `reduced_motion` | enum | `crossfade` / `instant` | `crossfade` | Fallback behavior when reduced motion is requested |

## Formula & Procedural Algorithm
For $k$-th unit in a sequence of $M$ units with stagger $\Delta t$ and duration $D$:

$$t_{\text{start}}(k) = k \cdot \Delta t, \qquad T_{\text{total}} = (M - 1) \cdot \Delta t + D$$

```text
function schedule_kinetic_type(units, stagger_ms = 35, duration_ms = 420, prefers_reduced = false):
  if prefers_reduced:
    return [{ unit: u, delay_ms: 0, duration_ms: 150, transform: "none" } for u in units]
  return [
    { unit: u, delay_ms: i * stagger_ms, duration_ms: duration_ms, transform: "translateY(0)" }
    for i, u in enumerate(units)
  ]
```

## Grounded References & Standards
- **W3C**, *WCAG 2.2 Success Criterion 2.2.2* (Pause, Stop, Hide) & *2.3.3* (Animation from Interactions).
- **W3C**, *Media Queries Level 5* (`prefers-reduced-motion`).
