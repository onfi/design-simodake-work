# Style Deep-Dive: Neon Layered Cyber-Editorial

`@references/02-rough-visual-competition/styles/neon-layered-cyber-editorial(contrast_floor=78, radius_scale=0.2)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.20, Radius: 2px, Border: 1px glowing, Shadow: 8px emissive, Chroma: 0.34, TypeRatio: 1.500, Media: 0.50, Motion: 0.52)`
- **Concept & Tone**: Early-digital cyber-editorial aesthetic where hyper-saturated RGB neon ink layers collide over deep obsidian voids, mixing multi-column magazine typography with wireframe fragments, scanline textures, and overlapping discourse sidebars.
- **Color & Polarity**: Pitch-black CRT void (`oklch(0.11 0.02 270)`) electrified by fluorescent magenta (`oklch(0.68 0.29 335)`), electric cyan (`oklch(0.84 0.18 195)`), and acid chartreuse (`oklch(0.88 0.24 130)`).
- **Typography**: *Multi-Layer Discourse Annotated Type* combining bold condensed headlines, italicized pull-quotes, and monospaced marginalia.
- **Companion Techniques**: `@references/03-detailed-style-definition/color-systems/neon-emissive-cyber`, `@references/03-detailed-style-definition/typography/multi-layer-discourse-annotated-type`, `@references/04-page-and-asset-production/motion-and-interaction/glitch-slice-horizontal-tear`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $70$–$100$ | `78` | Minimum luminance contrast for neon-on-obsidian editorial copy |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `0.2` | Corner radius multiplier (sharp editorial blocks with slight trim) |

## Formula & Procedural Algorithm
Additive RGB phosphor bloom halo $B(r)$ around emissive stroke of luminance $L_e$ at distance $r$:
$$B(r) = L_e \cdot \exp\left(-\frac{r^2}{2\sigma^2}\right), \quad \sigma = 6\text{ px}$$

```text
function render_cyber_editorial(canvas_W, canvas_H):
  fill_void(color = oklch(0.11, 0.02, 270))
  draw_scanline_overlay(pitch = 4, alpha = 0.08)
  draw_overlapping_column(x = 0.08 * canvas_W, accent = oklch(0.68, 0.29, 335), glow_sigma = 6)
  draw_discourse_sidebar(x = 0.68 * canvas_W, accent = oklch(0.84, 0.18, 195), font = "mono")
```

## Grounded References & Standards
- **Early Digital Print & Cyber-Magazine Design**, *RGB Emissive Ink Simulation & Layered Discourse*.
- **APCA Dark-Mode Emissive Legibility**, *Controlling Halation on High-Chroma Dark Surfaces*.
