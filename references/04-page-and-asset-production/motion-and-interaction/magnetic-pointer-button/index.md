# Motion & Interaction: Magnetic Pointer Button

`@references/04-page-and-asset-production/motion-and-interaction/magnetic-pointer-button(pointer proximity, attraction radius, spring return)`

## Intent & Definition
Subtly pulls an interactive control toward the pointer cursor when within a defined activation radius, then springs it back to center upon pointer exit.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `attraction_radius_px` | `float` | `48.0` | Distance from element center where magnetic pull engages. |
| `pull_strength` | `float` | `0.35` | Fraction of pointer delta applied to element translation. |
| `return_stiffness` | `float` | `260.0` | Spring stiffness when snapping back to origin. |

## Formula & Procedural Algorithm
$\vec{p}_{\text{elem}} = s \cdot (\vec{p}_{\text{cursor}} - \vec{p}_{\text{center}})$ for $\|\vec{p}_{\text{cursor}} - \vec{p}_{\text{center}}\| \le R$.

```text
on pointermove:
  delta = pointer_pos - element_center
  if length(delta) <= attraction_radius_px:
    target = delta * pull_strength
  else:
    target = (0, 0)
  step spring toward target and apply translate3d
```

## Grounded References & Standards
- W3C Pointer Events Level 3 (`pointermove`, `pointerleave`).
- Fine-pointer media query (`@media (pointer: fine)`) to restrict to mouse/trackpad.
