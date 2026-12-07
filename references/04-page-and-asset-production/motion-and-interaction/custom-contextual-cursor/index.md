# Motion & Interaction: Custom Contextual Cursor

`@references/04-page-and-asset-production/motion-and-interaction/custom-contextual-cursor(lerp follower, contextual morphing, pointer-events none)`

## Intent & Definition
Renders a lightweight overlay reticle that smoothly interpolates toward the native pointer position and morphs scale or label based on hovered interactive targets.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `lerp_factor` | `float` | `0.18` | Exponential smoothing factor per frame toward pointer. |
| `base_size_px` | `float` | `16.0` | Default diameter of the cursor indicator. |
| `hover_scale` | `float` | `2.5` | Scale multiplier when hovering actionable elements. |

## Formula & Procedural Algorithm
$\vec{x}_{n+1} = \vec{x}_n + \alpha (\vec{x}_{\text{pointer}} - \vec{x}_n)$, where $\alpha \in (0, 1]$ is the frame-rate-independent lerp factor.

```text
on pointermove: store target_x, target_y and inspect target data-cursor attribute
on each frame:
  cursor_x += (target_x - cursor_x) * lerp_factor
  cursor_y += (target_y - cursor_y) * lerp_factor
  apply transform translate3d(cursor_x, cursor_y, 0) scale(active_scale)
```

## Grounded References & Standards
- W3C Pointer Events Level 3 & `@media (hover: hover) and (pointer: fine)`.
- `pointer-events: none` to prevent hit-testing interference.
