# Style Deep-Dive: Hyper-Editorial Annotated Grid

`@references/02-rough-visual-competition/styles/hyper-editorial-annotated-grid(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.24, Radius: 0px, Border: 1px hairline, Shadow: 0px, Chroma: 0.08, TypeRatio: 1.250, Media: 0.30, Motion: 0.15)`
- Multi-layered, densely cross-referenced editorial system featuring wide marginalia rails, dotted leader callouts, multi-voice discourse annotations, and crisp hairline grid subdivisions.
- **Recommended Phase 3/4 Companions**: `@references/04-page-and-asset-production/layouts/hyper-annotated-marginalia-spread`, `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`, `@references/03-detailed-style-definition/typography/multi-layer-discourse-annotated-type`, `@references/03-detailed-style-definition/surfaces-and-elevation/flat-hairline-border-system`, `@references/04-page-and-asset-production/vectors/dotted-leader-and-calligraphic-arrow`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#cc2626`, `sub=#141414`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `75` | Minimum luminance contrast for primary text and micro-marginalia |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (annotated spreads favor `0px`) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=dominant)`; crisp hairline-subdivided (`1px` `visible rule`, `0px` radius) multi-column spread pairing a primary discourse column with a wide marginalia rail and dotted leader callouts. Track ratios via `@references/04-page-and-asset-production/layouts/hyper-annotated-marginalia-spread`. |
| **Fill** | Dominant face = `void` (editorial spread ground, `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`); supporting faces = `type only` across three-tier typographic scales (primary discourse, commentary, footnote marginalia), `photo` figures, and dotted leader callout lines. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=hairline, adjacency_mode=shared_unified)`. |
| **Face Relations** | *Adjacent*: Boundary = `rule` (`1px` hairline grid subdivisions and dotted leader lines) and `gap` between primary column and marginalia rail. Difference = `shared` (primary text and marginalia sit on the same ground, differentiated by typographic scale ratio $r_{\text{layer}}$ and rail position). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = primary discourse column and spread ground by area, with marginalia anchored to reference lines. Echo = synchronized baseline alignment across marginalia tracks. Balance, Depth order: Not specified. |

## Formula & Procedural Algorithm
Three-tier typographic scale ratio $r_{\text{layer}}$ separating primary discourse, commentary, and footnote marginalia:
$$S_{\text{comment}} = \frac{S_{\text{body}}}{r_{\text{layer}}}, \quad S_{\text{note}} = \frac{S_{\text{body}}}{r_{\text{layer}}^2}, \quad W_{\text{margin}} \ge 0.28\,W_{\text{spread}}$$

```text
function layout_annotated_spread(spread_w, body_blocks, notes, r_layer = 1.25):
  margin_w = spread_w * 0.30
  main_w = spread_w - margin_w - 32
  render_primary_column(body_blocks, width = main_w, size_px = 16)
  for note in notes:
    anchor_y = locate_reference_line(note.target_id)
    place_marginalia(note.text, x = main_w + 32, y = anchor_y, size_px = 16 / r_layer)
    draw_dotted_leader(from = note.anchor_xy, to = (main_w + 28, anchor_y))
```

## Grounded References & Standards
- **Scholarly Marginalia & Hypertext Print**, *Multi-Voice Discourse & Cross-Reference Anchoring*.
- **W3C CSS Grid & Subgrid**, *Synchronized Baseline Alignment Across Marginalia Tracks*.
