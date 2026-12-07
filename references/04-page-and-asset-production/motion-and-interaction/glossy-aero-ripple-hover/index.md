# Motion & Interaction: Glossy Aero Ripple Hover

`@references/04-page-and-asset-production/motion-and-interaction/glossy-aero-ripple-hover(translucent gloss, radial ripple, specular sheen)`

## Intent & Definition
Projects a translucent radial specular highlight and expanding concentric ripple ring from the pointer entry coordinate across glossy, glass-like surfaces on hover or press, evoking tactile aquatic refraction and polished acrylic controls.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `ripple_duration_ms` | `int` | `520` | Expansion and fade-out duration of the radial ripple ring. |
| `max_ripple_scale` | `float` | `2.6` | Maximum scale multiplier relative to the surface diagonal. |
| `specular_opacity` | `float` | `0.38` | Peak opacity of the pointer-tracking glossy highlight. |
| `rim_glow_px` | `float` | `12.0` | Softness radius of the inner specular rim highlight. |

## Formula & Procedural Algorithm
Local pointer coordinates $(x_p, y_p)$ anchor a radial gradient highlight $I(r) = \alpha_{\text{spec}} \exp\!\left(-\frac{r^2}{2\sigma^2}\right)$, while the ripple ring expands as $R(t) = R_{\max} \cdot \left(1 - (1 - t/T)^3\right)$ with inverse-quadratically decaying opacity $\alpha_r(t) = \alpha_0 (1 - t/T)^2$.

```text
on pointer enter or click at local coordinates (xp, yp):
  position radial specular sheen center at (xp, yp)
  if prefers_reduced_motion:
    highlight surface with static specular_opacity tint without expanding ring
  else:
    spawn ripple layer centered at (xp, yp)
    animate scale 0.1 -> max_ripple_scale and opacity specular_opacity -> 0 over ripple_duration_ms
    track pointer move to update specular sheen center smoothly
```

## Grounded References & Standards
- W3C CSS Backgrounds and Borders Module Level 3 (`radial-gradient`, `box-shadow` inset highlights).
- W3C Filter Effects Module Level 1 (`backdrop-filter`) & WCAG 2.2 SC 1.4.3 (Contrast Minimum) for overlaid text legibility.
