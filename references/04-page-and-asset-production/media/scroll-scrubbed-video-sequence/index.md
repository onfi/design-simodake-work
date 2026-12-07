# Media: Scroll-Scrubbed Video Sequence

`@references/04-page-and-asset-production/media/scroll-scrubbed-video-sequence(frame_count=120, scroll_span_vh=250, smoothing_tau=0.12, keyframe_interval=1)`

## Intent & Definition
Binds video or pre-decoded frame-sequence playback directly to vertical scroll progress, turning a product reveal or architectural walkthrough into a tactile, user-paced timeline. Uses exponential smoothing and dense keyframes (or image-sequence canvases) to eliminate seek stutter.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `frame_count` | integer | $30$–$300$ | `120` | Total discrete frames in the scrubbed sequence |
| `scroll_span_vh` | viewport height % | $100$–$500$ | `250` | Scroll distance over which the full sequence plays |
| `smoothing_tau` | seconds | $0.05$–$0.3$ | `0.12` | Exponential damping time constant for frame interpolation |
| `keyframe_interval` | integer (GOP) | $1$–$5$ | `1` | All-intra (`GOP=1`) encoding for instant random-access seeking |

## Formula & Procedural Algorithm
Normalized scroll progress $p \in [0, 1]$ across container top $y_0$ and scrollable span $H_{\text{span}}$:
$$p = \text{clamp}\left(\frac{y_{\text{scroll}} - y_0}{H_{\text{span}}},\, 0,\, 1\right)$$
Frame-rate-independent exponential smoothing toward target frame $f_{\text{target}} = p \cdot (N - 1)$ over frame delta $\Delta t$:
$$f_{t} = f_{t-1} + \left(1 - e^{-\Delta t / \tau}\right)\left(f_{\text{target}} - f_{t-1}\right)$$

```text
function update_scrubbed_sequence(scroll_y, start_y, span_px, current_frame, total_frames, dt, tau):
  p = clamp((scroll_y - start_y) / span_px, 0.0, 1.0)
  target_frame = p * (total_frames - 1)
  alpha = 1.0 - exp(-dt / tau)
  next_frame = current_frame + alpha * (target_frame - current_frame)
  draw_frame_index(round(next_frame))
  return next_frame
```

## Grounded References & Standards
- **W3C HTML Living Standard** (`HTMLMediaElement.currentTime` and `requestAnimationFrame` render loop).
- **W3C Media Queries Level 5** (`prefers-reduced-motion: reduce` fallback to static keyframe).
