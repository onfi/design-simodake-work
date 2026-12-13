# Style Deep-Dive: Generative Glitch Data

`@references/02-rough-visual-competition/styles/generative-glitch-data(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.20, Radius: 0px, Border: 1px solid, Shadow: 0px, Chroma: 0.26, TypeRatio: 1.250, Media: 0.40, Motion: 0.70)`
- Algorithmic signal-corruption aesthetic featuring horizontal slice tearing, RGB channel bit-shifts, CRT scanline modulation, and deterministic monospace telemetry overlays.
- **Recommended Phase 3/4 Companions**: `@references/04-page-and-asset-production/motion-and-interaction/glitch-slice-horizontal-tear`, `@references/04-page-and-asset-production/motion-and-interaction/crt-scanline-flicker-pulse`, `@references/03-detailed-style-definition/typography/technical-developer-mono`, `@references/03-detailed-style-definition/color-systems/neon-emissive-cyber`, `@references/04-page-and-asset-production/layouts/full-bleed-interactive-canvas`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#00f0ff`, `sub=#ff0055`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum luminance contrast for telemetry and glitched headings |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (hard `0px` rectangular slices) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `strip` on `ortho`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=strip, partition_mode=dominant)` slicing the canvas into horizontal scanline bands with pseudo-random horizontal displacement (`0px` corners); Visibility = `color-field edge` at torn slice boundaries and `visible rule` (`1px` solid borders on telemetry frames). Ratios via `@references/04-page-and-asset-production/layouts/full-bleed-interactive-canvas`. |
| **Fill** | Dominant face carries `photo` or `solid field` disrupted by RGB channel-shifted slices (`@references/03-detailed-style-definition/color-systems/neon-emissive-cyber`); supporting surfaces carry `pattern` (CRT scanline modulation) and `type only` deterministic monospace telemetry overlays. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=pattern_hatch, edge_mode=hairline, adjacency_mode=strict_distinct)`. `gradient`: Not specified. |
| **Face Relations** | *Adjacent*: Boundary = `field edge` or `overlap` where displaced horizontal strips tear across underlying bands, plus `rule` (`1px` border) around telemetry boxes. Difference = `distinct` via chromatic RGB channel offsets between shifted strips. Alternation, Junction: Not specified. *Non-adjacent*: Dominance = primary frame buffer by area; high-chroma RGB shifts and telemetry overlays carry accent contrast. Echo = recurring horizontal tear bands and scanline pitch across the frame. Balance: Not specified. Depth order = monospace telemetry overlays sit above the glitched scanline buffer. |

## Formula & Procedural Algorithm
Pseudo-random horizontal slice displacement $\Delta x_k$ for scanline band $k$ with chromatic channel offset $\delta_{\text{RGB}}$:
$$I_{\text{out}}(x, y) = \big(R(x + \Delta x_k + \delta_{\text{RGB}}, y),\; G(x + \Delta x_k, y),\; B(x + \Delta x_k - \delta_{\text{RGB}}, y)\big)$$

```text
function apply_generative_glitch(frame_buffer, seed, tear_prob = 0.18, rgb_shift = 4):
  rng = init_prng(seed)
  for band_y in range(0, frame_buffer.height, slice_h = 8):
    dx = rng.next_float() < tear_prob ? rng.range(-24, 24) : 0
    shift_band_channel(frame_buffer, band_y, channel = "R", offset = dx + rgb_shift)
    shift_band_channel(frame_buffer, band_y, channel = "G", offset = dx)
    shift_band_channel(frame_buffer, band_y, channel = "B", offset = dx - rgb_shift)
  overlay_scanlines(pitch = 2, opacity = 0.14)
```

## Grounded References & Standards
- **Databending & Generative Signal Art**, *Deterministic Scanline Displacement & Chromatic Aberration*.
- **W3C CSS `prefers-reduced-motion`**, *Static Fallback States for High-Frequency Glitch Animations*.
