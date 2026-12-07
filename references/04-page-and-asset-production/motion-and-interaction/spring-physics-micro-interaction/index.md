# Motion & Interaction: Spring Physics Micro-Interaction

`@references/04-page-and-asset-production/motion-and-interaction/spring-physics-micro-interaction(damped harmonic oscillator, stiffness, damping ratio)`

## Intent & Definition
Drives interactive state changes (toggles, presses, snaps) using a second-order damped spring solver rather than fixed-duration Bézier curves, preserving velocity across interruptions.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `stiffness` | `float` | `320.0` | Spring constant $k$ governing return force. |
| `damping` | `float` | `24.0` | Damping coefficient $c$ controlling oscillation decay. |
| `mass` | `float` | `1.0` | Virtual mass $m$ of the animated property. |

## Formula & Procedural Algorithm
$F = -k(x - x_{\text{target}}) - c \cdot v$, with acceleration $a = \frac{F}{m}$ integrated per frame.

```text
on each frame with dt:
  force = -stiffness * (x - target) - damping * velocity
  velocity += (force / mass) * dt
  x += velocity * dt
  if abs(x - target) < epsilon and abs(velocity) < epsilon: snap x to target
```

## Grounded References & Standards
- Classical damped harmonic oscillator mechanics.
- Semi-implicit Euler integration for real-time UI frame stability.
