# Emphasis: Live Pulse Indicator Dot

`@references/04-page-and-asset-production/emphasis/live-pulse-indicator-dot(dot_size_px=8, pulse_scale=2.2, period_ms=1800)`

## Intent & Definition
Pairs a solid status dot with an expanding, fading concentric ring to communicate real-time activity (e.g., "Live", "Online", "Syncing") without distracting from adjacent copy.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `dot_size_px` | `px` | $6\text{–}12$ | `8` | Diameter of the core status circle |
| `pulse_scale` | multiplier | $1.8\text{–}2.8$ | `2.2` | Maximum scale factor of the expanding ring |
| `period_ms` | `ms` | $1200\text{–}2600$ | `1800` | Full cycle duration of one pulse |

## Formula & Procedural Algorithm
At normalized cycle phase $\phi \in [0, 1)$, the ring radius $r(\phi)$ expands while its opacity $\alpha(\phi)$ decays:
$$r(\phi) = r_0 \cdot \bigl(1 + (s_{\text{pulse}} - 1)\phi\bigr), \quad \alpha(\phi) = 0.75 \cdot (1 - \phi)$$

```text
function render_live_pulse_dot(center_pt, dot_size = 8, pulse_scale = 2.2, period_ms = 1800):
  draw_circle(center_pt, radius = dot_size / 2, alpha = 1.0)
  if prefers_reduced_motion(): return
  phase = (now_ms() % period_ms) / period_ms
  ring_r = (dot_size / 2) * (1 + (pulse_scale - 1) * phase)
  draw_circle(center_pt, radius = ring_r, alpha = 0.75 * (1 - phase))
```

## Grounded References & Standards
- **W3C**, *WCAG 2.2 SC 2.2.2* (Pause, Stop, Hide; subtle non-distracting motion).
- **W3C**, *CSS Motion & `prefers-reduced-motion` Media Query* (Static dot fallback).
