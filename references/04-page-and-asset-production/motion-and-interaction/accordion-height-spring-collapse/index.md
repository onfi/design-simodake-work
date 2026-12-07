# Motion & Interaction: Accordion Height Spring Collapse

`@references/04-page-and-asset-production/motion-and-interaction/accordion-height-spring-collapse(grid-template-rows, interpolate-size, zero-reflow)`

## Intent & Definition
Expands and collapses disclosure panels smoothly between `0` and `auto` intrinsic height using CSS Grid row-track interpolation or `interpolate-size`.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `duration_ms` | `int` | `280` | Duration of expand/collapse transition. |
| `easing` | `cubic-bezier` | `(0.2, 0, 0, 1)` | Snappy deceleration for responsive disclosure. |
| `fade_content` | `bool` | `true` | Pairs opacity transition with height expansion. |

## Formula & Procedural Algorithm
$r(t) = E(t)\,\text{fr}$ on `grid-template-rows: 0fr -> 1fr`, with inner wrapper `overflow: hidden`.

```text
wrap panel content in inner div with overflow: hidden
set outer container display: grid and grid-template-rows: 0fr
on toggle open: transition grid-template-rows to 1fr over duration_ms
```

## Grounded References & Standards
- W3C CSS Grid Layout Module Level 1 (`0fr` to `1fr` transition).
- W3C CSS Values and Units Level 5 (`interpolate-size: allow-keywords`).
