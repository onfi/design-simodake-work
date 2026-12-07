# Motion & Interaction: Page Curtain Wipe Transition

`@references/04-page-and-asset-production/motion-and-interaction/page-curtain-wipe-transition(route transition overlay, two-phase wipe, non-blocking)`

## Intent & Definition
Sweeps an opaque or tinted full-viewport curtain across the screen during route changes, masking DOM swap latency before revealing the incoming view.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `enter_ms` | `int` | `320` | Time for curtain to cover the viewport. |
| `exit_ms` | `int` | `380` | Time for curtain to uncover the new route. |
| `wipe_direction` | `enum` | `bottom-to-top` | Axis and direction of the curtain sweep. |

## Formula & Procedural Algorithm
$y_{\text{curtain}}(t) = (1 - 2t) \cdot 100\%$ across cover ($t \in [0, 0.5]$) and uncover ($t \in [0.5, 1]$) phases.

```text
on navigation start:
  animate curtain scaleY/translateY to cover viewport (enter_ms)
  swap route content while covered
  animate curtain out to reveal new route (exit_ms)
```

## Grounded References & Standards
- W3C CSS Transforms & Will-Change optimization.
- Accessible focus management on route completion.
