# Motion & Interaction: Hover Card 3D Tilt & Glare

`@references/04-page-and-asset-production/motion-and-interaction/hover-card-3d-tilt-glare(perspective projection, rotateX/rotateY, specular glare)`

## Intent & Definition
Tilts a card in 3D space toward or away from the pointer based on normalized local coordinates, paired with a radial specular highlight that tracks the cursor.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `max_tilt_deg` | `float` | `10.0` | Maximum rotation angle around X and Y axes. |
| `perspective_px` | `float` | `1000.0` | CSS perspective distance for depth foreshortening. |
| `glare_opacity` | `float` | `0.18` | Peak opacity of the radial specular overlay. |

## Formula & Procedural Algorithm
$\theta_x = (0.5 - v) \cdot 2\theta_{\max}$, $\theta_y = (u - 0.5) \cdot 2\theta_{\max}$, where $(u, v) \in [0, 1]^2$ are normalized pointer coordinates.

```text
on pointermove over card:
  u = (pointer_x - rect.left) / rect.width
  v = (pointer_y - rect.top) / rect.height
  rot_x = (0.5 - v) * 2.0 * max_tilt_deg
  rot_y = (u - 0.5) * 2.0 * max_tilt_deg
  apply perspective(perspective_px) rotateX(rot_x) rotateY(rot_y)
  position radial-gradient glare at (u * 100%, v * 100%)
```

## Grounded References & Standards
- W3C CSS Transforms Module Level 2 (`perspective()`, `rotateX()`, `rotateY()`).
- Pointer Events Level 3.
