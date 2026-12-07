# Motion & Interaction: Drag-and-Reorder Spring Snap

`@references/04-page-and-asset-production/motion-and-interaction/drag-and-reorder-spring-snap(pointer capture, midpoint swap, spring settle)`

## Intent & Definition
Allows users to grab and drag list or grid items while neighboring items smoothly spring into their swapped slots based on bounding-box midpoints.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `drag_scale` | `float` | `1.03` | Subtle elevation scale on the active dragged item. |
| `swap_threshold` | `float` | `0.5` | Fractional overlap required to trigger slot exchange. |
| `settle_stiffness` | `float` | `380.0` | Spring stiffness when releasing into the target slot. |

## Formula & Procedural Algorithm
Swap item $i$ with $j$ when $\text{center}_i > \text{center}_j$ (downward) or $\text{center}_i < \text{center}_j$ (upward).

```text
on pointerdown: capture pointer, record initial rect, elevate dragged item
on pointermove: translate dragged item by pointer delta
  check midpoint against neighboring items; if crossed, reorder array and animate siblings
on pointerup: release capture and spring dragged item to its new slot origin
```

## Grounded References & Standards
- W3C Pointer Events Level 3 (`setPointerCapture`).
- WAI-ARIA Authoring Practices for accessible keyboard reordering alternatives.
