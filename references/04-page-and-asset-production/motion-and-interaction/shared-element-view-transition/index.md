# Motion & Interaction: Shared-Element View Transition

`@references/04-page-and-asset-production/motion-and-interaction/shared-element-view-transition(view-transition-name, geometry morph, cross-fade)`

## Intent & Definition
Continuously morphs a shared UI element (such as a thumbnail or title) from its origin bounding box in one view to its destination bounding box in the next view.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `transition_duration_ms` | `int` | `350` | Duration of the geometry and cross-fade interpolation. |
| `easing` | `cubic-bezier` | `(0.22, 1, 0.36, 1)` | Smooth deceleration curve for spatial continuity. |
| `isolation_layer` | `string` | `root` | Named snapshot group isolating the shared element. |

## Formula & Procedural Algorithm
$\mathbf{M}(t) = (1 - E(t))\mathbf{B}_{\text{old}} + E(t)\mathbf{B}_{\text{new}}$, interpolating position, scale, and opacity.

```text
assign matching view-transition-name to origin and destination elements
wrap DOM state or route update in document.startViewTransition()
browser captures old/new snapshots and interpolates bounding-box transform
```

## Grounded References & Standards
- W3C CSS View Transitions Module Level 1 (`document.startViewTransition`).
- FLIP (First, Last, Invert, Play) spatial continuity pattern.
