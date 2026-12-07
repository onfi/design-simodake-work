# Motion & Interaction: Glitch Slice Horizontal Tear

`@references/04-page-and-asset-production/motion-and-interaction/glitch-slice-horizontal-tear(horizontal slice, clip-path tear, chromatic split)`

## Intent & Definition
Briefly fractures a visual or typographic element into horizontal `clip-path` bands that displace laterally in opposite directions with optional red/cyan channel separation, evoking analog tape tracking errors or digital frame-buffer tearing.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `slice_count` | `int` | `5` | Number of horizontal clip bands generated during a tear burst. |
| `max_tear_px` | `float` | `14.0` | Maximum lateral displacement of a displaced slice in pixels. |
| `burst_duration_ms` | `int` | `240` | Total duration of one active glitch burst. |
| `cooldown_ms` | `int` | `3200` | Quiet resting interval between bursts when looping. |

## Formula & Procedural Algorithm
Each band $i \in [0, M-1]$ spans vertical bounds $[y_i, y_{i+1}]$ via `inset` clipping and shifts horizontally by $s_i(k) = A_{\text{tear}} \cdot (-1)^i \cdot \eta(i, k)$ during active burst window $t \bmod (T_{\text{burst}} + T_{\text{cool}}) < T_{\text{burst}}$, snapping back to $0$ during cooldown.

```text
partition target element into slice_count horizontal inset layers
on trigger or burst interval:
  if prefers_reduced_motion:
    skip lateral displacement and chromatic split; apply brief opacity pulse
  else:
    for each slice i in 0..slice_count-1:
      step horizontal offset and optional channel shadow across 3..4 discrete frames within burst_duration_ms
    reset all slices to 0px offset for cooldown_ms
```

## Grounded References & Standards
- W3C CSS Masking Module Level 1 (`clip-path: inset(...)`).
- WCAG 2.2 Success Criterion 2.3.1 (Three Flashes or Below Threshold) & 2.2.2 (Pause, Stop, Hide).
