# Style Deep-Dive: Jitter Cinematic Title Motion

`@references/02-rough-visual-competition/styles/jitter-cinematic-title-motion(contrast_floor=82, radius_scale=0.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.44, Radius: 0px, Border: 0px, Shadow: 0, Chroma: 0.14, TypeRatio: 1.500, Media: 0.45, Motion: 0.85)`
- **Concept & Tone**: Psychological thriller and nocturnal cinema title-sequence aesthetic built on hand-scratched letterforms, micro-frame optical gate jitter, oxidized sepia film grain, and razor-sharp widescreen framing.
- **Color & Polarity**: Oxidized silver-nitrate shadow (`oklch(0.11 0.015 60)`) and aged celluloid sepia (`oklch(0.32 0.04 55)`) contrasted with bleached bone title ink (`oklch(0.92 0.02 85)`) and dried-ochre accents (`oklch(0.58 0.14 45)`).
- **Typography**: *Hand-Scratched Jitter Title Type* with irregular baseline wobble, distressed ligatures, and wide-tracked uppercase credits.
- **Companion Techniques**: `@references/03-detailed-style-definition/typography/hand-scratched-jitter-title-type`, `@references/04-page-and-asset-production/motion-and-interaction/jitter-frame-title-sequence`, `@references/03-detailed-style-definition/color-systems/sepia-oxidized-nocturnal`, `@references/03-detailed-style-definition/surfaces-and-elevation/scratched-celluloid-film-surface`, `@references/04-page-and-asset-production/layouts/full-bleed-editorial-hero`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#c91f24`, `sub=#e6e3dc`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $70$–$105$ | `82` | Minimum luminance contrast for scratched titles over dark film grain |
| `radius_scale` | multiplier | $0.0$–$0.5$ | `0.0` | Corner radius multiplier (widescreen `0px` frame gate) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=undivided)` inside a razor-sharp `0px`-radius widescreen frame gate; Visibility = `invisible` (undivided widescreen gate, `0px` border). Ratios via the Phase 4 partition catalog (`@references/04-page-and-asset-production/layouts/full-bleed-editorial-hero`). |
| **Fill** | Dominant face is an oxidized silver-nitrate dark `solid field` overlaid with aged celluloid sepia `pattern` (film grain); foreground carries `type only` hand-scratched title lettering in bleached bone ink with dried-ochre accents. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=none, adjacency_mode=strict_distinct)` and `@references/03-detailed-style-definition/color-systems/sepia-oxidized-nocturnal`. `gradient`, `photo`: Not specified. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (jittered title ink over film-grain backdrop; no internal cut lines). Difference = `distinct` (bleached bone title ink over dark oxidized shadow). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = nocturnal film-grain void by area; scratched title type carries sole focal weight. Echo, Balance: Not specified. Depth order = hand-scratched title ink sits above the sepia film-grain layer and dark substrate. |

## Formula & Procedural Algorithm
Discrete stepped frame jitter $(\Delta x_n, \Delta y_n, \Delta \theta_n)$ sampled at $12\text{ fps}$ gate cadence with bounded displacement $\epsilon_p = 1.5\text{ px}$:
$$\Delta x_n = \epsilon_p \cdot \text{hash}(n, 1), \quad \Delta y_n = \epsilon_p \cdot \text{hash}(n, 2), \quad \Delta \theta_n = 0.6^\circ \cdot \text{hash}(n, 3)$$

```text
function render_jitter_title_frame(frame_idx, fps = 12):
  gate_step = floor(frame_idx * (fps / 60))
  dx, dy, dtheta = optical_gate_jitter(gate_step, max_px = 1.5, max_deg = 0.6)
  draw_film_grain(density = 0.14, color = oklch(0.32, 0.04, 55))
  draw_scratched_title(offset = (dx, dy), rotate = dtheta, color = oklch(0.92, 0.02, 85))
```

## Grounded References & Standards
- **Optical Title-Sequence Filmmaking**, *12 fps Gate Weave & Hand-Etched Celluloid Typography*.
- **W3C `prefers-reduced-motion`**, *Static Fallback for High-Frequency Jitter Sequences*.
