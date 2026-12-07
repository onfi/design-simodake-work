# Component: Segmented Control and Toggle Group

`@references/03-detailed-style-definition/components/segmented-control-and-toggle-group(max_segments=5, track_padding_px=4, segment_height_dp=36)`

## Intent & Definition
- Mutually exclusive inline option switcher (e.g., Monthly/Annual billing, List/Grid view, Light/Dark mode) housed in a shared pill or rectangular track.
- Uses an animated sliding indicator pill behind the active segment to reinforce spatial continuity.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `max_segments` | count | $2$–$5$ | `5` | Maximum segments before switching to tabs or select |
| `track_padding_px` | px | $2$–$6$ | `4` | Inner inset between outer track and active thumb |
| `segment_height_dp` | dp | $32$–$44$ | `36` | Segment control height |

## Formula & Procedural Algorithm
Concentric corner radius of the active thumb $r_{\text{thumb}}$ tracks the outer track radius $r_{\text{track}}$:
$$r_{\text{thumb}} = \max(0,\; r_{\text{track}} - P_{\text{track}}), \quad W_{\text{seg}} = \frac{W_{\text{track}} - 2 P_{\text{track}}}{N_{\text{seg}}}$$

```text
function render_segmented_control(options, active_idx, r_track = 10, pad = 4):
  assert 2 <= len(options) <= 5
  r_thumb = max(0, r_track - pad)
  draw_track(padding = pad, radius = r_track)
  animate_thumb_to(index = active_idx, radius = r_thumb, duration_ms = 180)
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA APG — Radio Group & Toolbar Patterns* (arrow-key navigation).
- **Miller (1956)**, *Working Memory Chunking* ($N \le 5$ for rapid visual scanning).
