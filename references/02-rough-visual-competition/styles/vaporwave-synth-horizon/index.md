# Style Deep-Dive: Vaporwave Synth Horizon

`@references/02-rough-visual-competition/styles/vaporwave-synth-horizon(contrast_floor=70, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.28, Radius: 4px, Border: 1px neon, Shadow: 0px 0px 18px glow, Chroma: 0.28, TypeRatio: 1.414, Media: 0.50, Motion: 0.55)`
- Retro-futuristic 1980s–90s digital nostalgia combining perspective wireframe terrain grids, neon magenta-cyan-amber horizon gradients, CRT scanline textures, and chrome or pixel-display typography.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/neon-emissive-cyber`, `@references/04-page-and-asset-production/vectors/svg-filter-pipelines`, `@references/04-page-and-asset-production/motion-and-interaction/scroll-linked-parallax-depth`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `70` | Minimum luminance contrast for neon text on deep violet grounds |
| `radius_scale` | multiplier | $0.0$–$1.5$ | `1.0` | Corner radius multiplier (retro UI windows favor `4px` or `0px`) |

## Formula & Procedural Algorithm
Perspective horizon grid projection with exponential depth spacing $z_k$ and neon glow falloff:
$$y_k = y_{\text{horizon}} + \frac{H_{\text{grid}}}{k^{1.4}}, \quad \text{Glow} = \text{oklch}(0.75, 0.28, 325)$$

```text
function draw_synth_horizon(w, h, y_horizon, lines = 16):
  draw_gradient_sky(0, y_horizon, stops = ["#120428", "#6b0f6c", "#ff6b35"])
  for k in 1 .. lines:
    y = y_horizon + (h - y_horizon) * pow(k / lines, 1.4)
    draw_line(0, y, w, y, color = oklch(0.78, 0.26, 200), glow = 8)
```

## Grounded References & Standards
- **1980s Computer Graphics & Synthwave Aesthetics**, *Perspective Wireframes & Horizon Gradients*.
- **APCA Contrast Guidelines**, *High-Chroma Neon Legibility on Dark Grounds*.
