# Typography: Hand-Scratched Jitter Title Type

`@references/03-detailed-style-definition/typography/hand-scratched-jitter-title-type(frame_count=3, displacement_px=2.5, boil_fps=8)`

## Intent & Definition
Raw, tactile title typography inspired by hand-etched film titles, drypoint engraving, and frame-by-frame "line-boil" animation. Introduces controlled vertex micro-jitter across a short cycle of discrete noise frames at a low stepped frame rate, evoking human imperfection and analog kinetic energy.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `frame_count` | frames | $2 - 6$ | `3` | Number of distinct jittered outline frames in the loop |
| `displacement_px` | px | $1.0 - 5.0$ | `2.5` | Maximum per-vertex spatial perturbation amplitude |
| `boil_fps` | Hz (fps) | $4 - 12$ | `8` | Stepped frame rate for the line-boil cycle |

## Formula & Procedural Algorithm
For vertex $\mathbf{p}_i$ at frame index $s \in \{0, \dots, N - 1\}$ with deterministic noise vector $\mathbf{u}_{i,s} \in [-1, 1]^2$:

$$\mathbf{p}'_{i,s} = \mathbf{p}_i + \delta_{\text{px}} \cdot \mathbf{u}_{i,s}, \qquad s(t) = \lfloor t \cdot f_{\text{boil}} \rfloor \bmod N$$

```text
function generate_scratched_jitter_frames(vertices, frame_count = 3, displacement_px = 2.5, boil_fps = 8):
  frames = []
  for s in range(frame_count):
    frame_verts = []
    for i, v in enumerate(vertices):
      nx = deterministic_noise_signed(i, s, 0) * displacement_px
      ny = deterministic_noise_signed(i, s, 1) * displacement_px
      frame_verts.append({ x: round(v.x + nx, 2), y: round(v.y + ny, 2) })
    frames.append(frame_verts)
  return { frames: frames, step_duration_ms: round(1000.0 / boil_fps, 1), reduced_motion_fallback: frames[0] }
```

## Grounded References & Standards
- **Stepped Line-Boil & Hand-Etched Title Craft** (discrete frame-cycle jitter and tactile analog irregularity).
- **W3C**, *Media Queries Level 5* (`prefers-reduced-motion` static-frame fallback).
