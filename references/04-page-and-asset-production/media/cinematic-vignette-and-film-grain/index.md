# Media: Cinematic Vignette and Film Grain

`@references/04-page-and-asset-production/media/cinematic-vignette-and-film-grain(vignette_strength=0.28, vignette_radius_pct=72, grain_opacity=0.06, grain_size_px=1.5)`

## Intent & Definition
Applies subtle radial edge falloff (vignette) and fine monochrome silver-halide-style luminance grain to digital photography or flat gradients. Draws visual focus toward the center of the frame and eliminates sterile digital banding in dark tones.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `vignette_strength` | normalized float | $0.0$–$0.6$ | `0.28` | Edge darkening intensity at frame corners |
| `vignette_radius_pct` | percentage | $40$–$95$ | `72` | Clear central radius before falloff begins |
| `grain_opacity` | normalized float | $0.0$–$0.15$ | `0.06` | Overlay opacity of monochrome luminance noise |
| `grain_size_px` | pixels | $1.0$–$3.0$ | `1.5` | Spatial grain particle scale |

## Formula & Procedural Algorithm
Normalized radial distance $d \in [0, 1]$ from frame center $(0.5, 0.5)$ with clear radius $r_0$:
$$v(d) = 1 - \text{vignette\_strength} \cdot \text{smoothstep}(r_0,\, 1.0,\, d)$$
Monochrome grain $\eta(x, y) \sim \mathcal{N}(0, \sigma)$ is composited via soft-light or overlay blending so midtones gain texture without clipping blacks or whites.

```text
function apply_vignette_and_grain(pixel_rgb, x, y, width, height, r0, strength, grain_op):
  nx = (x / width - 0.5) * 2.0
  ny = (y / height - 0.5) * 2.0
  d = min(1.0, sqrt(nx * nx + ny * ny) / sqrt(2.0))
  falloff = 1.0 - strength * smoothstep(r0, 1.0, d)
  noise = (pseudo_random(x, y) - 0.5) * 2.0 * grain_op
  return clamp_rgb(pixel_rgb * falloff + noise)
```

## Grounded References & Standards
- **Optical Cos⁴ Law** (natural lens edge illumination falloff).
- **W3C Filter Effects Module Level 1** (`feTurbulence` monochrome fractal noise compositing).
