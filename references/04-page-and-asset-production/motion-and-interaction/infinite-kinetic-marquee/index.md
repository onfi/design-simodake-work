# Motion & Interaction: Infinite Kinetic Marquee

`@references/04-page-and-asset-production/motion-and-interaction/infinite-kinetic-marquee(seamless loop, dual-track translation, velocity modulation)`

## Intent & Definition
Translates duplicated content tracks continuously along a horizontal or vertical axis, resetting seamlessly at the half-track boundary for an uninterrupted loop.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `base_velocity_px_s` | `float` | `80.0` | Base translation speed in pixels per second. |
| `gap_px` | `float` | `32.0` | Spacing between repeated track items. |
| `pause_on_hover` | `bool` | `true` | Whether pointer hover decelerates or pauses the track. |

## Formula & Procedural Algorithm
$x(t) = -\left((v \cdot t) \bmod W_{\text{track}}\right)$, where $W_{\text{track}}$ is the pixel width of one complete item set.

```text
duplicate item_set into Track A and Track B side-by-side
on each animation frame with delta_t:
  offset_x = (offset_x - velocity * delta_t) mod track_width
  apply transform translate3d(offset_x, 0, 0)
```

## Grounded References & Standards
- W3C CSS Transforms Module Level 1.
- WCAG 2.2 Success Criterion 2.2.2 (Pause, Stop, Hide) for moving content.
