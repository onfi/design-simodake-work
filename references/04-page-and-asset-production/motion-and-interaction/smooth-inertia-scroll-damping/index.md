# Motion & Interaction: Smooth Inertia Scroll Damping

`@references/04-page-and-asset-production/motion-and-interaction/smooth-inertia-scroll-damping(exponential decay, virtual scroll, frame-rate independent)`

## Intent & Definition
Applies exponential damping to native or virtual scroll deltas so rapid wheel or trackpad inputs glide smoothly to rest without abrupt stops.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `damping_lambda` | `float` | `8.5` | Decay rate constant controlling glide duration. |
| `wheel_multiplier` | `float` | `1.0` | Scaling factor applied to raw wheel deltas. |
| `snap_threshold_px` | `float` | `0.2` | Residual delta below which scrolling settles. |

## Formula & Procedural Algorithm
$y_{n+1} = y_{\text{target}} + (y_n - y_{\text{target}}) e^{-\lambda \Delta t}$, ensuring identical feel across 60Hz and 120Hz displays.

```text
on wheel or scroll input: update target_y
on each animation frame with dt:
  current_y = target_y + (current_y - target_y) * exp(-damping_lambda * dt)
  if abs(target_y - current_y) < snap_threshold_px: current_y = target_y
  apply scroll offset
```

## Grounded References & Standards
- Frame-rate-independent exponential smoothing ($1 - e^{-\lambda \Delta t}$).
- Respects `prefers-reduced-motion: reduce` by disabling virtual inertia.
