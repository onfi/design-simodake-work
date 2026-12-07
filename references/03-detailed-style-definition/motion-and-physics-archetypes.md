# Motion Archetypes and Spring Physics

Motion communicates spatial causality, interruptibility, and physical mass without violating user comfort.

---

## 1. Named Motion Archetypes (Emphasized Easing & Spring Physics)

| Archetype | Duration / Settle | Curve / Physics Model | Optimal Use Case |
| :--- | :--- | :--- | :--- |
| **Snappy / Utility** | $120 - 180\text{ ms}$ | `cubic-bezier(0.2, 0.0, 0.0, 1.0)` | Toggles, tooltips, hover states |
| **Emphasized Decelerate (Enter)** | $250 - 350\text{ ms}$ | `cubic-bezier(0.05, 0.7, 0.1, 1.0)` | Drawers, modals, cards entering |
| **Emphasized Accelerate (Exit)** | $150 - 220\text{ ms}$ | `cubic-bezier(0.3, 0.0, 0.8, 0.15)` | Dismissing toasts, closing overlays |
| **Spring / Interruptible** | Settling $\approx 300 - 500\text{ ms}$ | Damped harmonic oscillator | Drag-and-drop, bottom sheets, spatial morphs |
| **Linear (Constant)** | Continuous | $f(t) = t$ | Progress bars, indeterminate spinners |

---

## 2. Damped Harmonic Oscillator (Fluid Spring Physics)

For displacement $x(t)$ with stiffness $k$, damping $c$, and mass $m = 1$:

$$\ddot{x} + c\,\dot{x} + k\,x = 0, \quad \zeta = \frac{c}{2\sqrt{k}}$$

- **Critically damped ($\zeta = 1.0$)**: Fastest settle with zero overshoot (recommended for UI panels/modals).
- **Underdamped ($\zeta \in [0.65, 0.85]$)**: Subtle natural bounce for playful consumer interactions.

---

## 3. Choreography & Vestibular Safety
- **Stagger Timing**: $\Delta t_i = i \cdot \delta$ ($\delta \in [20, 40]\text{ ms}$, total cap $\le 300\text{ ms}$).
- **Reduced Motion Fallback**: Under `prefers-reduced-motion: reduce`, replace spatial translations/scales with $\le 150\text{ ms}$ **opacity cross-fades**.

## Grounded References & Standards
- **Fluid Interface Spring Physics** (interruptible spring physics & damping ratio $\zeta$).
- **Emphasized Easing & Motion Standards** (`cubic-bezier(0.05, 0.7, 0.1, 1.0)` emphasized easing).
- **W3C**, *CSS Media Queries Level 5* (`prefers-reduced-motion`).

## 4. Procedural Spring Stepper
```text
function step_spring(x, v, target, k = 300, c = 34.6, dt = 1/60):
  a = -k * (x - target) - c * v
  v_next = v + a * dt
  x_next = x + v_next * dt
  return (x_next, v_next)
```
