# Motion & Interaction: Reduced Motion Graceful Fallback

`@references/04-page-and-asset-production/motion-and-interaction/reduced-motion-graceful-fallback(prefers-reduced-motion, opacity cross-fade, vestibular safety)`

## Intent & Definition
Detects the user's OS-level reduced-motion preference and replaces spatial translations, parallax, and continuous loops with instant state changes or gentle opacity cross-fades.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `media_query` | `string` | `prefers-reduced-motion: reduce` | System preference query. |
| `fallback_duration_ms` | `int` | `150` | Brief opacity cross-fade duration when motion is reduced. |
| `disable_parallax` | `bool` | `true` | Zeroes out scroll-linked spatial offsets. |

## Formula & Procedural Algorithm
$\Delta \vec{x}_{\text{reduced}} = \vec{0}$, $\alpha(t) = E_{\text{linear}}(t)$ over $t \le 150\,\text{ms}$.

```text
query matchMedia('(prefers-reduced-motion: reduce)')
if reduced motion is active:
  disable scroll-linked transforms, parallax, and auto-playing loops
  replace spatial entrances with brief opacity-only transitions
```

## Grounded References & Standards
- W3C Media Queries Level 5 (`prefers-reduced-motion`).
- WCAG 2.2 Success Criterion 2.3.3 (Animation from Interactions).
