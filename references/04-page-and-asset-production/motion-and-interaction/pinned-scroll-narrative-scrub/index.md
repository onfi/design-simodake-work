# Motion & Interaction: Pinned Scroll Narrative Scrub

`@references/04-page-and-asset-production/motion-and-interaction/pinned-scroll-narrative-scrub(sticky container, scroll-scrubbed timeline, keyframe interpolation)`

## Intent & Definition
Pins a visual stage within the viewport while vertical scroll distance drives a continuous, reversible keyframe timeline across narrative beats.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `pin_distance_vh` | `float` | `300.0` | Total scroll runway height in viewport-height units. |
| `scrub_progress` | `float` | `[0.0, 1.0]` | Normalized scroll position within the pinned runway. |
| `beat_count` | `int` | `4` | Number of discrete narrative stages mapped along the timeline. |

## Formula & Procedural Algorithm
$t = \text{clamp}\left(\frac{y_{\text{scroll}} - y_{\text{start}}}{y_{\text{end}} - y_{\text{start}}}, 0, 1\right)$, with beat index $k = \lfloor t \cdot N \rfloor$ and local progress $u = (t \cdot N) - k$.

```text
position stage container with sticky top-0 inside runway of height pin_distance_vh
compute t = clamp((scroll_y - start_y) / (end_y - start_y), 0.0, 1.0)
interpolate active scene properties using beat index k and local progress u
```

## Grounded References & Standards
- W3C CSS Positioned Layout Module Level 3 (`position: sticky`).
- W3C Scroll-driven Animations (`view-timeline` range mapping).
