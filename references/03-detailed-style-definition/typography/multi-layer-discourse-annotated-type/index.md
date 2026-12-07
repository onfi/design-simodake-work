# Typography: Multi-Layer Discourse Annotated Type

`@references/03-detailed-style-definition/typography/multi-layer-discourse-annotated-type(layer_count=3, scale_ratio=0.72, z_opacity_step=0.25)`

## Intent & Definition
Polyphonic, layered typographic architecture that presents primary narrative text alongside synchronized secondary commentary, marginalia, glosses, or metadata tracks. Uses geometric scale stepping, z-plane opacity stratification, and collision-free track offsets so multiple voices remain legible simultaneously.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `layer_count` | layers | $2 - 5$ | `3` | Number of simultaneous typographic discourse strata |
| `scale_ratio` | ratio | $0.55 - 0.85$ | `0.72` | Size multiplier applied to each subordinate discourse layer |
| `z_opacity_step` | alpha step | $0.10 - 0.35$ | `0.25` | Opacity reduction per depth step behind the primary layer |

## Formula & Procedural Algorithm
For discourse layer $k \in \{0, 1, \dots, K - 1\}$ with base body size $f_0$:

$$f_k = f_0 \cdot r_s^k, \qquad \alpha_k = \max\!\big(0.35,\ 1.0 - k \cdot \Delta\alpha\big), \qquad \Delta y_k = k \cdot (f_0 \cdot 0.45)$$

```text
function build_multilayer_discourse_tracks(f0 = 18, layer_count = 3, scale_ratio = 0.72, z_opacity_step = 0.25):
  tracks = []
  for k in range(layer_count):
    size_px = round(f0 * (scale_ratio ** k), 1)
    opacity = round(max(0.35, 1.0 - k * z_opacity_step), 2)
    offset_y_px = round(k * f0 * 0.45, 1)
    tracks.append({ layer_index: k, size_px: size_px, opacity: opacity, offset_y_px: offset_y_px, z_index: layer_count - k })
  return tracks
```

## Grounded References & Standards
- **Critical Editorial & Polyphonic Layout Systems** (parallel glosses, marginalia tracks, and typographic stratification).
- **W3C**, *WCAG 2.2* / *APCA* (minimum contrast floor on attenuated background layers).
