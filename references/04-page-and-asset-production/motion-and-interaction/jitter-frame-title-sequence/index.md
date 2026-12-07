# Motion & Interaction: Jitter Frame Title Sequence

`@references/04-page-and-asset-production/motion-and-interaction/jitter-frame-title-sequence(hand-drawn jitter, frame cycling, quantized offset)`

## Intent & Definition
Cycles display typography or title lockups through discrete, quantized micro-offsets and slight rotational perturbations at a fixed low frame rate to evoke hand-inked animation cels or physical print registration jitter.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `frame_rate_hz` | `float` | `8.0` | Discrete stepping frequency in frames per second. |
| `max_offset_px` | `float` | `2.5` | Maximum horizontal and vertical translation amplitude in pixels. |
| `max_rotation_deg` | `float` | `0.8` | Maximum rotational perturbation per frame in degrees. |
| `frame_count` | `int` | `4` | Number of distinct seeded jitter states before repeating. |

## Formula & Procedural Algorithm
Quantized frame index $k(t) = \lfloor t \cdot f_{\text{hz}} \rfloor \bmod N$ drives deterministic pseudo-random offsets $\Delta x_k = A_x \cdot h_x(k)$, $\Delta y_k = A_y \cdot h_y(k)$, and $\theta_k = A_\theta \cdot h_\theta(k)$, where $h(\cdot) \in [-1, 1]$ is a seeded hash function.

```text
precompute N deterministic jitter tuples (dx, dy, rot) within [-max_offset_px, max_offset_px] and [-max_rotation_deg, max_rotation_deg]
if prefers_reduced_motion:
  apply static identity transform (0, 0, 0deg)
else:
  step frame_index k = floor(elapsed_s * frame_rate_hz) mod N using discrete steps() timing
  apply transform translate3d(dx[k], dy[k], 0) rotate(rot[k])
```

## Grounded References & Standards
- W3C CSS Easing Functions Level 1 (`steps(N, jump-none)` discrete timing).
- WCAG 2.2 Success Criterion 2.2.2 (Pause, Stop, Hide) & 2.3.3 (Animation from Interactions).
