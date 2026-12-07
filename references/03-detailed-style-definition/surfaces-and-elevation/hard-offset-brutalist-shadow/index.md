# Surface & Elevation: Hard Offset Brutalist Shadow
`@references/03-detailed-style-definition/surfaces-and-elevation/hard-offset-brutalist-shadow(...)`

## Intent & Definition
Hard offset brutalist shadow uses zero-blur, full-opacity solid translations to create stark, graphic figure-ground separation. It rejects soft atmospheric realism in favor of high-contrast, ink-stamped geometry that emphasizes crisp edges and tactile press states.

## Parameters
| Parameter | Symbol | Typical Range | Description |
| :--- | :--- | :--- | :--- |
| Horizontal Offset | $\Delta x$ | $3 - 10\,\text{px}$ | Rigid X-axis translation |
| Vertical Offset | $\Delta y$ | $3 - 10\,\text{px}$ | Rigid Y-axis translation |
| Blur Radius | $\sigma$ | $0\,\text{px}$ | Strictly zero blur for razor-sharp edge |
| Border Stroke | $w_b$ | $2 - 4\,\text{px}$ | Heavy solid perimeter stroke |
| Press Translation | $\delta_p$ | $0.5 - 1.0$ | Fraction of offset collapsed on active press |

## Formula & Procedural Algorithm
In the resting state, the shadow polygon $P_{\text{shadow}}$ is translated by $(\Delta x, \Delta y)$ with $\sigma = 0$. During an active press state with factor $\delta_p \in [0, 1]$, the foreground surface translates toward the shadow while the shadow offset shrinks:
$$P_{\text{fg}}' = P_{\text{fg}} + \delta_p \cdot (\Delta x, \Delta y), \quad (\Delta x', \Delta y') = (1 - \delta_p) \cdot (\Delta x, \Delta y)$$

```text
function evaluate_brutalist_shadow(dx, dy, press_factor):
    fg_translate_x = press_factor * dx
    fg_translate_y = press_factor * dy
    shadow_dx = (1.0 - press_factor) * dx
    shadow_dy = (1.0 - press_factor) * dy
    return {
        fg_offset: (fg_translate_x, fg_translate_y),
        shadow_offset: (shadow_dx, shadow_dy),
        blur: 0,
        opacity: 1.0
    }
```

## Grounded References & Standards
- Graphic printmaking and stencil-print offset registration principles.
- W3C CSS Backgrounds and Borders Module Level 3 (`box-shadow` with `0px` blur radius).
- WCAG 2.2 Contrast (Minimum) SC 1.4.3 for high-contrast ink-on-surface legibility.
