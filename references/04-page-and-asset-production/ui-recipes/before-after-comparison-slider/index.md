# UI Recipe: Before/After Comparison Slider

`@references/04-page-and-asset-production/ui-recipes/before-after-comparison-slider(initial_split=0.5, handle_dp=44, step_pct=5)`

## Intent & Definition
Overlays two aligned visual states with a draggable and keyboard-accessible divider handle for direct side-by-side inspection.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `initial_split` | ratio | $0.2$–$0.8$ | `0.5` | Initial horizontal divider position |
| `handle_dp` | dp | $44$–$56$ | `44` | Minimum touch target diameter for the drag handle |
| `step_pct` | percent | $1$–$10$ | `5` | Keyboard arrow-key increment per press |

## Formula & Procedural Algorithm
$$ x_{\text{clip}} = \text{clamp}(p, 0, 1) \cdot W_{\text{frame}}, \quad \Delta p_{\text{key}} = \pm \frac{\text{step\_pct}}{100} $$

```text
function update_comparison_split(pointer_x, frame_w):
  split = clamp(pointer_x / frame_w, 0.0, 1.0)
  clip_after_layer(width = split * frame_w)
  position_handle(x = split * frame_w, hitbox >= 44)
```

## Grounded References & Standards
- **W3C WAI-ARIA Authoring Practices**, *Slider Pattern (`aria-valuenow`, `aria-valuemin`, `aria-valuemax`)*.
- **Fitts's Law**, *44 dp Minimum Drag Handle Target*.
