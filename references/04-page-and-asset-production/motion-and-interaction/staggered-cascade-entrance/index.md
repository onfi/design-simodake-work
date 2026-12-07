# Motion & Interaction: Staggered Cascade Entrance

`@references/04-page-and-asset-production/motion-and-interaction/staggered-cascade-entrance(choreographed delay, index offset, entrance rhythm)`

## Intent & Definition
Sequences a group of sibling elements into view by applying an incremental time delay per item index, establishing visual hierarchy and directional flow.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `stagger_step_ms` | `int` | `45` | Incremental delay added per sibling index. |
| `max_total_delay_ms` | `int` | `400` | Cap on cumulative stagger delay to prevent sluggishness. |
| `translate_y_px` | `float` | `20.0` | Initial vertical offset before settling to rest. |

## Formula & Procedural Algorithm
$\text{delay}_i = \min(i \cdot \Delta t,\; \Delta t_{\max})$, where $i \in \{0, 1, \dots, n-1\}$ is the element index.

```text
for each item i in sibling_list:
  delay_i = min(i * stagger_step_ms, max_total_delay_ms)
  schedule transition from (opacity: 0, translateY: translate_y_px) to (opacity: 1, translateY: 0) at delay_i
```

## Grounded References & Standards
- W3C CSS Transitions & Animations Level 1.
- Nielsen Norman Group / Material Motion choreography guidelines on total entrance duration.
