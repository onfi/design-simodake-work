# Layout: Sticky Scrollytelling Chapter

`@references/04-page-and-asset-production/layouts/sticky-scrollytelling-chapter(chapter_count=4, media_col=0.58, step_vh=85)`

## Intent & Definition
Narrative progression layout where a pinned visual stage updates statefully as discrete text chapters scroll past threshold triggers in an adjacent column.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `chapter_count` | integer | $3\text{–}8$ | `4` | Number of sequential narrative steps |
| `media_col` | proportion | $0.50\text{–}0.65$ | `0.58` | Width fraction of the sticky visual stage |
| `step_vh` | viewport % | $60\text{–}110$ | `85` | Vertical scroll distance per narrative chapter |

## Formula & Procedural Algorithm
$$i_{\text{active}} = \left\lfloor \frac{y_{\text{scroll}} - y_{\text{start}}}{\text{step\_vh} \cdot H_{\text{vp}} / 100} \right\rfloor, \quad i \in [0, N - 1]$$

```text
function evaluate_scrollytelling(scroll_y, y_start, H_vp, step_vh, N):
  step_px = (step_vh / 100.0) * H_vp
  idx = clamp(floor((scroll_y - y_start) / step_px), 0, N - 1)
  progress = clamp(((scroll_y - y_start) % step_px) / step_px, 0.0, 1.0)
  return (idx, progress)
```

## Grounded References & Standards
- **Edward Tufte (1990)**, *Envisioning Information* (Narrative & Small Multiples).
- **W3C Intersection Observer API**, Threshold-Based Viewport Triggers.
