# Style Deep-Dive: Anti-Design & Radical Experimental

`@references/02-rough-visual-competition/styles/anti-design-experimental(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.22, Radius: 0px, Border: 2px raw, Shadow: 0px, Chroma: 0.26, TypeRatio: 1.618, Media: 0.40, Motion: 0.70)`
- Intentional structural subversion: asymmetric overlapping blocks, exposed raw grid lines, oversized colliding typography, and playable unconventional hero canvases—while keeping core navigation accessible. Ideal as the **1–2 bold/edgy options** in Phase 2 for indie studios, music/fashion, and challenger brands.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/complementary-split`, `@references/03-detailed-style-definition/typography/brutalist-experimental-display`, `@references/04-page-and-asset-production/layouts/expressive-spatial-layered`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#0000ee`, `sub=#ff0000`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (`0px` raw edges) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho` + `nest`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=dominant)` with exposed raw grid lines and `nest`ed asymmetric overlapping blocks (`0px` raw edges, alternating horizontal offsets); Visibility = `visible rule` (exposed raw grid lines and `2px` raw block borders). Ratios via `@references/04-page-and-asset-production/layouts/expressive-spatial-layered`. |
| **Fill** | Dominant face is a raw `solid field` ground; supporting blocks carry high-chroma `solid field` or `photo` fills and oversized colliding `type only` display type. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=thick_ink, adjacency_mode=strict_distinct)` and `@references/03-detailed-style-definition/color-systems/complementary-split`. `gradient`, `pattern`: Not specified. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (bounded to $\le 2$ overlapping layers) and `rule` (`2px` raw borders and exposed grid lines). Difference = `distinct` (high-chroma blocks and colliding type against the ground). Alternation = alternating horizontal offset parity across stacked blocks. Junction: Not specified. *Non-adjacent*: Dominance = raw ground by area, with oversized colliding typography and accessible navigation as primary anchors. Echo: Not specified. Balance = `asymmetric counterweight`. Depth order = accessible navigation and foreground raw blocks sit above the exposed grid and background layers. |

## Formula & Procedural Algorithm
Controlled rule-breaking bounded by readability and keyboard navigation invariants:
$$N_{\text{overlap}} \le 2, \quad |L^c|_{\text{nav}} \ge 75, \quad \text{hitbox} \ge 44\text{ px}$$

```text
function layout_anti_design_hero(blocks, nav):
  place_accessible_nav(nav, min_apca = 75, min_hitbox = 44)
  for i, b in enumerate(blocks):
    offset_x = (i % 2) * 32 - 16
    place_raw_block(b, x = b.x + offset_x, border = 2, radius = 0)
```

## Grounded References & Standards
- **Awwwards & CSS Design Awards (2024–2026)**, *Post-Brutalism & Anti-Design*.
- **W3C**, *WCAG 2.2 AA* (accessibility guardrails beneath experimental surfaces).
