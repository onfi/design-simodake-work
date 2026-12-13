# Style Deep-Dive: Neon Layered Cyber-Editorial

`@references/02-rough-visual-competition/styles/neon-layered-cyber-editorial(contrast_floor=78, radius_scale=0.2)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.20, Radius: 2px, Border: 1px glowing, Shadow: 8px emissive, Chroma: 0.34, TypeRatio: 1.500, Media: 0.50, Motion: 0.52)`
- **Concept & Tone**: Early-digital cyber-editorial aesthetic where hyper-saturated RGB neon ink layers collide over deep obsidian voids, mixing multi-column magazine typography with wireframe fragments, scanline textures, and overlapping discourse sidebars.
- **Color & Polarity**: Pitch-black CRT void (`oklch(0.11 0.02 270)`) electrified by fluorescent magenta (`oklch(0.68 0.29 335)`), electric cyan (`oklch(0.84 0.18 195)`), and acid chartreuse (`oklch(0.88 0.24 130)`).
- **Typography**: *Multi-Layer Discourse Annotated Type* combining bold condensed headlines, italicized pull-quotes, and monospaced marginalia.
- **Companion Techniques**: `@references/03-detailed-style-definition/color-systems/neon-emissive-cyber`, `@references/03-detailed-style-definition/typography/multi-layer-discourse-annotated-type`, `@references/04-page-and-asset-production/motion-and-interaction/glitch-slice-horizontal-tear`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#ff5e1a`, `sub=#00e5ff`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $70$–$100$ | `78` | Minimum luminance contrast for neon-on-obsidian editorial copy |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `0.2` | Corner radius multiplier (sharp editorial blocks with slight trim) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho` + `nest`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=dominant)` combining multi-column magazine cuts with `nest`ed overlapping discourse sidebars (`2px` corners); Visibility = `visible rule` (`1px` glowing borders) and `gap`. Ratios via `@references/04-page-and-asset-production/layouts/expressive-spatial-layered` or the Phase 4 partition catalog. |
| **Fill** | Dominant face is a pitch-black CRT void `solid field` overlaid with `pattern` (scanline texture); overlapping columns and sidebars carry `type only` multi-layer discourse typography and wireframe fragments in fluorescent magenta, electric cyan, and acid chartreuse with additive `gradient` phosphor bloom halos. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=hairline, adjacency_mode=strict_distinct)` and `@references/03-detailed-style-definition/color-systems/neon-emissive-cyber`. `photo`: Not specified. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (overlapping editorial columns and discourse sidebars) and `rule` (`1px` glowing borders). Difference = `distinct` (high-chroma magenta/cyan/chartreuse neon layers against pitch-black CRT void). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = pitch-black CRT void by area; emissive neon columns and pull-quotes carry editorial hierarchy. Echo = recurring neon glow halo and scanline pitch across columns. Balance: Not specified. Depth order = overlapping discourse sidebars and emissive neon text sit above the scanline-textured CRT void. |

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
