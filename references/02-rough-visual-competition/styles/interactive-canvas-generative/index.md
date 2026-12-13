# Style Deep-Dive: Interactive Canvas & Generative

`@references/02-rough-visual-competition/styles/interactive-canvas-generative(contrast_floor=78, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.35, Radius: 10px, Border: 1px, Shadow: 0.15, Chroma: 0.18, TypeRatio: 1.250, Media: 0.75, Motion: 0.85)`
- **Color & Polarity**: Adaptive dark or light studio ground (`oklch(0.13 0.01 250)` or `oklch(0.98 0.005 250)`) framing a full-bleed procedural canvas with high-contrast floating HUD controls. Body APCA $|L^c| \ge 78$.
- **Typography**: Clean *Geometric Sans* for floating control labels paired with *Monospace* for live seed/parameter readouts.
- **Spatial Rhythm**: Full-bleed interactive viewport (`100vw × 100vh`) with minimal docked parameter drawer (`260px–300px`) and `16px` safe-area insets.
- **Companion Techniques**: `@references/03-detailed-style-definition/spacing-and-grid-systems/full-bleed-breakout-container`, `@references/03-detailed-style-definition/components/range-slider-and-stepper-input`, `@references/04-page-and-asset-production/motion-and-interaction/reduced-motion-graceful-fallback`, `@references/03-detailed-style-definition/color-systems/adaptive-light-dark-inversion`, `@references/03-detailed-style-definition/typography/technical-developer-mono`, `@references/03-detailed-style-definition/surfaces-and-elevation/flat-hairline-border-system`, `@references/04-page-and-asset-production/layouts/full-bleed-interactive-canvas`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#14b8a6`, `sub=#fb7185`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | `65–95` | `78` | Minimum floating-control luminance contrast floor |
| `radius_scale` | multiplier | `0.5–1.5` | `1.0` | Multiplier applied to floating control drawer corners |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `nest`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=nest, partition_mode=dominant)` with an undivided full-bleed generative stage and a `nest`ed floating parameter drawer (`10px` corners, `16px` safe-area inset); Visibility = `visible rule` (`1px` drawer border) and `gap` (`16px` inset from viewport edge). Ratios via `@references/04-page-and-asset-production/layouts/full-bleed-interactive-canvas` and `@references/03-detailed-style-definition/spacing-and-grid-systems/full-bleed-breakout-container`. |
| **Fill** | Dominant face is an adaptive dark or light `solid field` studio ground carrying live procedural `pattern` / generative canvas visuals; floating drawer carries high-contrast `solid field` surface with `type only` geometric sans labels and monospace seed readouts. `@references/03-detailed-style-definition/color-systems/adaptive-light-dark-inversion(light_bg=0.98, dark_bg=0.13)` and `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=hairline, adjacency_mode=strict_distinct)`. `gradient`, `photo`: Not specified. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (floating parameter drawer over full-bleed generative canvas) and `rule` (`1px` drawer border). Difference = `distinct` (high-contrast floating drawer against generative stage). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = full-bleed generative canvas by area; floating drawer is compact secondary control surface. Echo, Balance: Not specified. Depth order = floating parameter drawer sits above the full-bleed generative canvas. |

## Formula & Procedural Algorithm
- **Frame-Budgeted Generative Loop**: Target frame time $\Delta t \le 16.6\text{ ms}$ ($60\text{ fps}$); pause or degrade particle density automatically when `prefers-reduced-motion` is active.
```text
function render_generative_stage(viewport, seed, reduced_motion):
  if reduced_motion:
    draw_static_seed_frame(viewport, seed)
  else:
    step_simulation(dt = min(frame_dt, 0.033), seed = seed)
  draw_floating_param_drawer(viewport, width = 280, inset = 16, radius = 10)
```

## Grounded References & Standards
- **Casey Reas & Ben Fry (2007)**, *Processing: A Programming Handbook for Visual Designers and Artists* (generative systems and interactive loops).
- **W3C WCAG 2.2**, *Success Criterion 2.2.2 Pause, Stop, Hide* (user control over continuous motion).
