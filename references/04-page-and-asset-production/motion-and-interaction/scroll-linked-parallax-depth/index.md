# Motion & Interaction: Scroll-Linked Parallax Depth

`@references/04-page-and-asset-production/motion-and-interaction/scroll-linked-parallax-depth(scroll progress, depth factor, GPU-composited translation)`

## Intent & Definition
Maps normalized viewport scroll progress to differential vertical or horizontal layer translations, creating an illusion of multi-plane spatial depth without triggering layout recalculation.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `scroll_progress` | `float` | `[0.0, 1.0]` | Normalized progress of the element's travel through the viewport. |
| `depth_factor` | `float` | `[-0.5, 0.5]` | Multiplier controlling layer speed relative to document scroll. |
| `max_offset_px` | `float` | `120.0` | Maximum pixel displacement at the extremes of scroll travel. |

## Formula & Procedural Algorithm
$y(p) = (p - 0.5) \cdot 2 \cdot \Delta y_{\max} \cdot d$, where $p \in [0, 1]$ is normalized scroll progress and $d$ is the depth factor.

```text
compute scroll_progress p in [0, 1] from element bounding rect
compute offset_y = (p - 0.5) * 2.0 * max_offset_px * depth_factor
apply GPU-composited transform translate3d(0, offset_y, 0)
```

## Grounded References & Standards
- W3C Scroll-driven Animations Module Level 1 (`scroll()` and `view()` timelines).
- Compositor-only transform properties (`transform: translate3d`) for 60/120fps frame budgets.
