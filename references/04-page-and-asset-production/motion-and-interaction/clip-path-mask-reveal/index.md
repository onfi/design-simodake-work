# Motion & Interaction: Clip-Path Mask Reveal

`@references/04-page-and-asset-production/motion-and-interaction/clip-path-mask-reveal(polygon inset mask, directional wipe, GPU-accelerated clipping)`

## Intent & Definition
Reveals media or typographic blocks by animating a geometric `clip-path` inset or polygon boundary from a collapsed state to full visibility.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `reveal_axis` | `enum` | `vertical` | Direction of mask expansion (`vertical`, `horizontal`, `radial`). |
| `duration_ms` | `int` | `750` | Total duration of the mask expansion in milliseconds. |
| `easing_curve` | `cubic-bezier` | `(0.16, 1, 0.3, 1)` | Deceleration curve for crisp arrival. |

## Formula & Procedural Algorithm
$\text{inset}(t) = \left( (1 - E(t)) \cdot 100\%,\; 0,\; 0,\; 0 \right)$ for a bottom-to-top reveal, where $E(t)$ is the eased progress in $[0, 1]$.

```text
initialize clip-path to inset(100% 0 0 0)
on intersection or trigger, advance normalized time t in [0, 1]
compute eased = cubic_bezier(t, 0.16, 1.0, 0.3, 1.0)
update clip-path to inset((1.0 - eased) * 100% 0 0 0)
```

## Grounded References & Standards
- W3C CSS Masking Module Level 1 (`clip-path: inset()` and `polygon()`).
- Intersection Observer API for viewport-triggered entry.
