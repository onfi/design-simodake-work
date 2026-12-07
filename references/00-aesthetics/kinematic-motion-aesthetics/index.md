# Aesthetics: Kinematic Motion Aesthetics

`@references/00-aesthetics/kinematic-motion-aesthetics(stiffness=280, damping=26, max_duration_ms=420)`

## Intent & Definition
- Governs the physical feel of interface motion using critically or slightly underdamped spring dynamics, velocity continuity, and asymmetric enter/exit timing.
- Ensures motion communicates spatial causality without delaying user task completion.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `stiffness` | N/m | $120$–$500$ | `280` | Spring stiffness constant $k$ |
| `damping` | N·s/m | $15$–$45$ | `26` | Viscous damping coefficient $c$ |
| `max_duration_ms` | ms | $150$–$600$ | `420` | Upper bound for UI state transitions |

## Formula & Procedural Algorithm
Damped harmonic oscillator equation with damping ratio $\zeta = c / (2\sqrt{mk})$:
$$m \ddot{x} + c \dot{x} + k (x - x_{\text{target}}) = 0, \quad \zeta = \frac{c}{2\sqrt{m k}} \approx 0.78$$

```text
function step_spring(x, v, target, k = 280, c = 26, dt = 0.016):
  accel = -k * (x - target) - c * v
  v_next = v + accel * dt
  x_next = x + v_next * dt
  return (x_next, v_next)
```

## Grounded References & Standards
- **Disney Twelve Basic Principles of Animation** (slow in/out, follow-through, anticipation).
- **W3C**, *CSS Prefers-Reduced-Motion* & *Web Animations API*.
