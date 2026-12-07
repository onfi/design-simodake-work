# Media: Ambient Looping Hero Video

`@references/04-page-and-asset-production/media/ambient-looping-hero-video(duration_s=8, max_bitrate_mbps=2.5, scrim_opacity=0.35, respect_reduced_motion=true)`

## Intent & Definition
Delivers silent, seamlessly looping background motion for hero sections without blocking First Contentful Paint or violating accessibility preferences. Pairs a lightweight poster frame with muted autoplay, a contrast-preserving scrim, and automatic static fallback under reduced-motion settings.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `duration_s` | seconds | $4$–$15$ | `8` | Loop cycle length; shorter loops reduce file size |
| `max_bitrate_mbps` | Mbps | $0.8$–$5.0$ | `2.5` | Target upper bitrate cap for web-encoded stream |
| `scrim_opacity` | normalized float | $0.0$–$0.75$ | `0.35` | Overlay scrim opacity for foreground text contrast |
| `respect_reduced_motion` | boolean | `true` / `false` | `true` | Pauses playback and shows poster when reduced motion is active |

## Formula & Procedural Algorithm
Estimated asset payload $S_{\text{MB}}$ for duration $T$ (seconds) at target bitrate $B_{\text{Mbps}}$:
$$S_{\text{MB}} = \frac{B_{\text{Mbps}} \cdot T}{8}$$
Foreground text contrast over the video + scrim must satisfy APCA $|L^c| \ge 75$ against the worst-case bright frame luminance $Y_{\text{max}}$ attenuated by scrim opacity $\alpha_s$:
$$Y_{\text{eff}} = (1 - \alpha_s)\,Y_{\text{max}} + \alpha_s\,Y_{\text{scrim}}$$

```text
function init_ambient_video(video_el, poster_src, prefers_reduced_motion, save_data):
  video_el.muted = true
  video_el.loop = true
  video_el.playsInline = true
  video_el.poster = poster_src
  if prefers_reduced_motion or save_data:
    video_el.pause()
    return "static-poster"
  video_el.play()
  return "playing"
```

## Grounded References & Standards
- **W3C Media Queries Level 5** (`prefers-reduced-motion: reduce`).
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ for body/display text over scrim).
