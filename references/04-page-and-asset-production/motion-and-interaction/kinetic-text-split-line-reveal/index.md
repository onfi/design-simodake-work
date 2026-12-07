# Motion & Interaction: Kinetic Text Split-Line Reveal

`@references/04-page-and-asset-production/motion-and-interaction/kinetic-text-split-line-reveal(line-box clipping, overflow hidden, staggered baseline)`

## Intent & Definition
Splits display typography into wrapped line containers with `overflow: hidden` and translates each line upward from below its baseline mask.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `line_stagger_ms` | `int` | `60` | Delay between consecutive text lines. |
| `duration_ms` | `int` | `650` | Duration of each line's upward translation. |
| `initial_skew_deg` | `float` | `3.0` | Optional subtle skew angle that resolves to `0deg`. |

## Formula & Procedural Algorithm
$y_i(t) = (1 - E(t - i \cdot \Delta t)) \cdot 110\%$, clipped within each line's `overflow: hidden` wrapper.

```text
segment heading text into individual line-wrapper spans with overflow: hidden
for each line i:
  set initial transform translateY(110%) skewY(initial_skew_deg)
  animate to translateY(0%) skewY(0deg) at delay i * line_stagger_ms
```

## Grounded References & Standards
- W3C CSS Overflow Module Level 3 (`overflow: clip` / `hidden`).
- ARIA `aria-label` on parent heading to preserve screen-reader continuity.
