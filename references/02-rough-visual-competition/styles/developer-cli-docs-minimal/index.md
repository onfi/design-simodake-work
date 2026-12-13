# Style Deep-Dive: Developer CLI & Docs Minimal

`@references/02-rough-visual-competition/styles/developer-cli-docs-minimal(contrast_floor=85, radius_scale=0.5)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.45, Radius: 6px, Border: 1px, Shadow: 0, Chroma: 0.06, TypeRatio: 1.200, Media: 0.15, Motion: 0.10)`
- **Color & Polarity**: Dual-polarity neutral ground (`oklch(0.14 0.008 250)` dark or `oklch(0.99 0.002 250)` light) with `1px` crisp structural borders and single semantic syntax accent. Body APCA $|L^c| \ge 85$.
- **Typography**: Clean *Neo-Grotesque* for prose ($r = 1.200$) paired with high-legibility *Monospace* for inline flags, command blocks, and API signatures.
- **Spatial Rhythm**: 3-zone documentation shell (sticky nav rail, `68ch` centered prose, right-hand anchor TOC) with `1px` hairline separators.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/adaptive-light-dark-inversion`, `@references/03-detailed-style-definition/color-systems/high-contrast-apca-accessible`, `@references/03-detailed-style-definition/typography/neo-grotesque-system`, `@references/03-detailed-style-definition/typography/technical-developer-mono`, `@references/03-detailed-style-definition/surfaces-and-elevation/flat-hairline-border-system`, `@references/04-page-and-asset-production/layouts/documentation-three-column-layout`, `@references/04-page-and-asset-production/ui-recipes/keyboard-shortcut-cheat-sheet`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#5e6ad2`, `sub=#27a644`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | `75–105` | `85` | Minimum prose and code-block luminance contrast floor |
| `radius_scale` | multiplier | `0.0–1.0` | `0.5` | Multiplier applied to code-block and callout corner radius |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho` (3-zone documentation shell: sticky nav rail, centered prose column, right-hand TOC): `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=dominant)`; zone widths via `@references/04-page-and-asset-production/layouts/documentation-three-column-layout`. Visibility: `visible rule` (`1px` crisp structural hairline borders). |
| **Fill** | Dominant face is `void` (dual-polarity neutral ground); supporting faces are `type only` (neo-grotesque prose and monospace code/flags) and `solid field` (subtle code-block/callout surfaces with single semantic syntax accent). `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=rule_hairline, adjacency_mode=shared_unified)`, `@references/03-detailed-style-definition/color-systems/adaptive-light-dark-inversion`, `@references/03-detailed-style-definition/color-systems/high-contrast-apca-accessible`. |
| **Face Relations** | *Adjacent*: Boundary = `rule` (`1px` hairline separators between nav rail, prose, and TOC); Difference = `shared` (all zones share the neutral ground, with code blocks as subtle tonal steps); Alternation: Not specified; Junction = `through` (full-height column separators). *Non-adjacent*: Dominance = centered prose column by area and reading focus; Echo, Balance, Depth order: Not specified. |

## Formula & Procedural Algorithm
- **Three-Zone Shell**: Left rail $W_{\text{nav}} = 240\text{ px}$, center prose $W_{\text{main}} \le 720\text{ px}$, right TOC $W_{\text{toc}} = 200\text{ px}$ when viewport $W \ge 1200\text{ px}$.
```text
function render_docs_shell(viewport_W, nav_tree, content, toc):
  show_nav = viewport_W >= 960
  show_toc = viewport_W >= 1200
  main_W = min(720, viewport_W - (240 if show_nav else 0) - (200 if show_toc else 0) - 64)
  draw_centered_prose(content, max_width = main_W, line_cap_ch = 68)
```

## Grounded References & Standards
- **W3C WCAG 2.2**, *Success Criterion 1.4.8 Visual Presentation* (line length $\le 80\text{ chars}$ and spacing).
- **ISO/IEC 26514**, *Systems and Software Engineering — Requirements for Designers and Developers of User Documentation*.
