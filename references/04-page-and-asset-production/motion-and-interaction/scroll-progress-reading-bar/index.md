# Motion & Interaction: Scroll Progress Reading Bar

`@references/04-page-and-asset-production/motion-and-interaction/scroll-progress-reading-bar(scaleX indicator, document scroll ratio, zero-JS option)`

## Intent & Definition
Displays a thin, fixed progress bar along the viewport edge whose horizontal scale maps directly to the reader's position within an article or page.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `bar_height_px` | `float` | `3.0` | Thickness of the progress indicator. |
| `transform_origin` | `string` | `left center` | Anchor edge for `scaleX` growth. |
| `target_scope` | `enum` | `article` | Scroll container (`document` or `article`). |

## Formula & Procedural Algorithm
$s_x = \text{clamp}\left(\frac{y_{\text{scroll}}}{H_{\text{scroll}} - H_{\text{viewport}}}, 0, 1\right)$ applied via `transform: scaleX(s_x)`.

```text
fix indicator bar at top-0 left-0 right-0 with transform-origin: left
bind scroll-timeline or scroll listener to compute ratio s_x in [0, 1]
apply transform: scaleX(s_x) without modifying width
```

## Grounded References & Standards
- W3C Scroll-driven Animations (`animation-timeline: scroll()`).
- Compositor-friendly `scaleX` instead of layout-triggering `width`.
