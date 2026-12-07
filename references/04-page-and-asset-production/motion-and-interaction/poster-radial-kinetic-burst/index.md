# Motion & Interaction: Poster Radial Kinetic Burst

`@references/04-page-and-asset-production/motion-and-interaction/poster-radial-kinetic-burst(radial burst, polar stagger, typographic explosion)`

## Intent & Definition
Radiates surrounding graphic badges, callout chips, or typographic rays outward along polar vectors from a central focal anchor on entrance or interaction, creating high-energy editorial poster composition dynamics.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `burst_radius_px` | `float` | `180.0` | Target radial distance from the focal origin in pixels. |
| `angular_spread_deg` | `float` | `360.0` | Total angular arc distributed across satellite elements. |
| `initial_scale` | `float` | `0.35` | Starting scale factor of each satellite at the focal origin. |
| `stagger_ms` | `int` | `35` | Incremental launch delay between adjacent radial satellites. |

## Formula & Procedural Algorithm
Satellite $i$ of $N$ receives polar angle $\phi_i = \phi_0 + \frac{i}{N} \cdot \Delta \phi$, translating along $(x_i(t), y_i(t)) = E(t - i \cdot \Delta t) \cdot R \cdot (\cos \phi_i, \sin \phi_i)$ while scaling $s_i(t) = s_0 + (1 - s_0) E(t - i \cdot \Delta t)$.

```text
compute polar angle phi_i = start_angle + (i / count) * angular_spread_deg for each satellite i
if prefers_reduced_motion:
  place all satellites at final (R * cos(phi_i), R * sin(phi_i)) and fade opacity 0 -> 1
else:
  initialize satellites at origin (0, 0) with scale(initial_scale) and opacity 0
  animate each satellite i with delay i * stagger_ms to translate3d(R*cos(phi_i), R*sin(phi_i), 0) scale(1)
```

## Grounded References & Standards
- W3C CSS Transforms Module Level 1 (`translate3d`, `scale`, `rotate`).
- W3C Web Animations API (WAAPI) & WCAG 2.2 SC 2.3.3 (Animation from Interactions).
