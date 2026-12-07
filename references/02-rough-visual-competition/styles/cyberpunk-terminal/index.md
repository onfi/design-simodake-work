# Style Deep-Dive: Cyberpunk & Terminal Dark-Tech

`@references/02-rough-visual-competition/styles/cyberpunk-terminal(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.30, Radius: 2-6px, Border: 1px glowing/wireframe, Shadow: 18px neon glow, Chroma: 0.24, TypeRatio: 1.200, Media: 0.30, Motion: 0.55)`
- **Color**: Deep obsidian/void base (`oklch(0.11 - 0.13, 0.01, 260)`) + high-chroma signal accents (laser cyan, acid green, or electric magenta) reserved strictly for $\le 5\%$ of surface area.
- **Typography**: *Technical / Developer Mono* (`JetBrains Mono`) for indices, telemetry, and CLI commands paired with sharp geometric sans headings.

- **Halation Guard**: Never pair pure `#00FF00` on `#000000`; keep base lifted (`L = 0.12 - 0.14`), attenuate accent chroma by $10-20\%$, and verify APCA light-on-dark $|L^c| \ge 75$.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$2.0$ | `1.0` | Multiplier applied to the style's base corner radius |

## Formula & Procedural Algorithm
```text
function render_cyberpunk_hud(W, H, accent_oklch):
  fill_canvas(0, 0, W, H, color = oklch(0.12, 0.01, 260))
  draw_wireframe_grid(step = 32, color = oklch(0.24, 0.02, 260, 0.4))
  draw_signal_accent(area_ratio_max = 0.05, color = accent_oklch, glow_sigma = 14)
```
- **Halation Guard**: Keep neon accents $\le 5\%$ of surface area and base lightness $L \in [0.11, 0.14]$.

## Grounded References & Standards
- **Andrew Somers / Myndex**, *APCA* dark-mode polarity contrast ($L^c$).
- **Tonal Elevation Systems** dark-theme chroma attenuation.
