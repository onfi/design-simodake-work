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
On the normalized viewport canvas $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH_{\text{vp}})$) with media-column proportion $r_{\text{media}} = \text{media\_col}$, the viewport partitions as $\Omega = R_{\text{narrative}} \sqcup R_{\text{stage}}$:
$$R_{\text{narrative}} = [0,\; 1 - r_{\text{media}}] \times [0, 1], \quad R_{\text{stage}} = [1 - r_{\text{media}},\; 1] \times [0, 1]$$
with area measures $\mu(R_{\text{narrative}}) = 1 - r_{\text{media}}$ and $\mu(R_{\text{stage}}) = r_{\text{media}}$. Across $N$ narrative chapters with step height $\Delta y_{\text{step}} = \frac{\text{step\_vh}}{100} H_{\text{vp}}$, the active chapter index is:
$$i_{\text{active}} = \text{clamp}\!\left(\left\lfloor \frac{y_{\text{scroll}} - y_{\text{start}}}{\Delta y_{\text{step}}} \right\rfloor,\; 0,\; N - 1\right)$$

```text
function evaluate_scrollytelling(W, H_vp, scroll_y, y_start, step_vh, N, media_col=0.58):
  R_narrative = rect(0.0, 0.0, 1.0 - media_col, 1.0)
  R_stage     = rect(1.0 - media_col, 0.0, media_col, 1.0)
  step_px = (step_vh / 100.0) * H_vp
  idx = clamp(floor((scroll_y - y_start) / step_px), 0, N - 1)
  progress = clamp(((scroll_y - y_start) % step_px) / step_px, 0.0, 1.0)
  return (scale(R_narrative, W, H_vp), scale(R_stage, W, H_vp), idx, progress)
```

## Grounded References & Standards
- **Edward Tufte (1990)**, *Envisioning Information* (Narrative & Small Multiples).
- **W3C Intersection Observer API**, Threshold-Based Viewport Triggers.
