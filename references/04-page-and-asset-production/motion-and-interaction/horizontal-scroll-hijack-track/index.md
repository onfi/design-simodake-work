# Motion & Interaction: Horizontal Scroll Hijack Track

`@references/04-page-and-asset-production/motion-and-interaction/horizontal-scroll-hijack-track(vertical-to-horizontal mapping, sticky track, overflow-x)`

## Intent & Definition
Translates a wide horizontal gallery track laterally in response to vertical page scrolling while the gallery stage remains pinned in the viewport.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `track_width_px` | `float` | `3200.0` | Total scrollable width of the horizontal track. |
| `viewport_width_px` | `float` | `1440.0` | Width of the visible stage container. |
| `easing_scrub` | `float` | `0.12` | Optional smoothing factor for scrub inertia. |

## Formula & Procedural Algorithm
$x(p) = -p \cdot (W_{\text{track}} - W_{\text{viewport}})$, where $p \in [0, 1]$ is vertical scroll progress through the sticky runway.

```text
set outer runway height proportional to (track_width - viewport_width)
pin inner viewport stage with position: sticky
compute vertical scroll progress p in [0, 1]
apply translate3d(-p * (track_width - viewport_width), 0, 0) to track
```

## Grounded References & Standards
- W3C CSS Positioned Layout Level 3 (`position: sticky`).
- Keyboard & assistive-technology accessibility: ensure all track items remain focusable.
