# Motion & Interaction: Skeleton Shimmer Loading Wave

`@references/04-page-and-asset-production/motion-and-interaction/skeleton-shimmer-loading-wave(linear-gradient sweep, background-position, placeholder)`

## Intent & Definition
Sweeps a low-contrast specular gradient across placeholder shapes to communicate active loading without layout shift.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `sweep_duration_ms` | `int` | `1600` | Period of one full shimmer pass. |
| `angle_deg` | `float` | `105.0` | Diagonal angle of the light band. |
| `base_opacity` | `float` | `0.08` | Subtle contrast of the shimmer highlight. |

## Formula & Procedural Algorithm
$x_{\text{bg}}(t) = (2t - 1) \cdot 100\%$ sweeping a `200%` wide linear-gradient across the placeholder.

```text
render placeholder boxes matching final content dimensions
apply linear-gradient(angle_deg, transparent, highlight, transparent) with background-size: 200% 100%
animate background-position from 200% 0 to -200% 0 infinitely
```

## Grounded References & Standards
- W3C CSS Images Module Level 3 (`linear-gradient`).
- Core Web Vitals: Cumulative Layout Shift (CLS) prevention via matched geometry.
