# Motion & Interaction: Stepped Stop-Motion Frame Snap

`@references/04-page-and-asset-production/motion-and-interaction/stepped-stop-motion-frame-snap(stop motion, discrete keyframe, tactile snap)`

## Intent & Definition
Replaces smooth continuous interpolation on state transitions or sprite sequences with a quantized `steps(N)` timing function, snapping transforms, rotations, or sprite frames through discrete poses to create a tactile, physical stop-motion cadence.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `step_count` | `int` | `6` | Number of discrete intermediate poses between start and end states. |
| `duration_ms` | `int` | `360` | Total transition duration across all discrete steps. |
| `jump_term` | `string` | `"jump-end"` | Step boundary alignment (`jump-start`, `jump-end`, `jump-none`, `jump-both`). |

## Formula & Procedural Algorithm
Given normalized elapsed time $u = \text{clamp}(t / T, 0, 1)$, the stepped progress function evaluates $S_N(u) = \frac{\lfloor u \cdot N \rfloor}{N}$ (for `jump-end`), snapping output pose $P(t) = P_0 + (P_1 - P_0) \cdot S_N(u)$.

```text
define start pose P0 and end pose P1 (e.g., rotation, scale, or sprite sheet offset)
if prefers_reduced_motion:
  transition opacity smoothly or snap immediately to P1
else:
  apply timing function steps(step_count, jump_term) over duration_ms
  evaluate P(t) = lerp(P0, P1, stepped_progress(t))
```

## Grounded References & Standards
- W3C CSS Easing Functions Level 1 (`steps()` timing function).
- WCAG 2.2 Success Criterion 2.3.3 (Animation from Interactions).
