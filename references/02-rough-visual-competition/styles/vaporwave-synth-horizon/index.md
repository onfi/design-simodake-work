# Style Deep-Dive: Vaporwave Synth Horizon

`@references/02-rough-visual-competition/styles/vaporwave-synth-horizon(contrast_floor=70, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.28, Radius: 4px, Border: 1px neon, Shadow: 0px 0px 18px glow, Chroma: 0.28, TypeRatio: 1.414, Media: 0.50, Motion: 0.55)`
- Retro-futuristic 1980s–90s digital nostalgia combining perspective wireframe terrain grids, neon magenta-cyan-amber horizon gradients, CRT scanline textures, and chrome or pixel-display typography.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/neon-emissive-cyber`, `@references/03-detailed-style-definition/typography/chrome-inflated-3d-bubble-type`, `@references/03-detailed-style-definition/surfaces-and-elevation/neon-glow-border-emission`, `@references/04-page-and-asset-production/layouts/surrealist-one-point-perspective-stage`, `@references/04-page-and-asset-production/vectors/svg-filter-pipelines`, `@references/04-page-and-asset-production/motion-and-interaction/scroll-linked-parallax-depth`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#ff71ce`, `sub=#01cdfe`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `70` | Minimum luminance contrast for neon text on deep violet grounds |
| `radius_scale` | multiplier | $0.0$–$1.5$ | `1.0` | Corner radius multiplier (retro UI windows favor `4px` or `0px`) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `strip` + `ortho`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=strip, partition_mode=dominant)` splitting the frame horizontally at the horizon into sky and perspective wireframe terrain bands, with optional `nest`ed retro UI windows (`0px`–`4px` corners); Visibility = `visible rule` (`1px` neon wireframe grid lines and borders). Ratios via `@references/04-page-and-asset-production/layouts/surrealist-one-point-perspective-stage`. |
| **Fill** | Dominant sky face carries a `gradient` (neon magenta-cyan-amber horizon stops); supporting terrain face carries `pattern` (perspective wireframe grid and CRT scanline textures) with `type only` chrome or pixel-display typography. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=gradient_directed, edge_mode=hairline, adjacency_mode=strict_distinct)` and `@references/03-detailed-style-definition/color-systems/neon-emissive-cyber`. `solid field`, `photo`: Not specified. |
| **Face Relations** | *Adjacent*: Boundary = `field edge` at the horizon line and `rule` (`1px` neon grid and window borders). Difference = `distinct` (luminous horizon gradient sky against dark-violet/cyan wireframe terrain). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = horizon sky and perspective grid by area, with neon magenta/cyan glow as accent carriers. Echo = exponentially spaced horizontal grid lines receding toward the horizon. Balance: Not specified. Depth order = chrome/pixel typography and neon UI windows sit above the horizon and scanline ground. |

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
