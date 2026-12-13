# Style Deep-Dive: Event-Score Broadsheet

`@references/02-rough-visual-competition/styles/fluxus-score-broadsheet(contrast_floor=80, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.34, Radius: 0px, Border: 1px hairline rule, Shadow: 0px, Chroma: 0.04, TypeRatio: 1.333, Media: 0.20, Motion: 0.15)`
- Minimalist instructional broadsheet and mail-art aesthetic driven by concise event-score imperatives, tabular hairline partitions, rubber-stamp metadata, and unadorned monospaced or grotesque typography on newsprint stock. Ideal for conceptual exhibitions, festival schedules, and participatory editorial platforms.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`, `@references/03-detailed-style-definition/typography/concrete-spatial-pattern-poetry`, `@references/03-detailed-style-definition/spacing-and-grid-systems/specimen-index-callout-grid`, `@references/04-page-and-asset-production/layouts/theatrical-broadsheet-dense-bill`, `@references/04-page-and-asset-production/vectors/rubber-stamp-and-seal-motif`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#141414`, `sub=#d9483b`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $65$–$105$ | `80` | Minimum luminance contrast for hairline rules and score instructions |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (broadsheet cells remain sharp `0px`) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho` (`partition_mode=modular`, tabular hairline broadsheet cells): `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=modular)`; layout proportions via `@references/04-page-and-asset-production/layouts/theatrical-broadsheet-dense-bill` and `@references/03-detailed-style-definition/spacing-and-grid-systems/specimen-index-callout-grid`. Visibility: `visible rule` (`1px` hairline cell rules). |
| **Fill** | Dominant face is `void` (unadorned newsprint stock with subtle grain); supporting faces are `type only` (terse imperative directives and index stamps). `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=rule_hairline, adjacency_mode=shared_unified)` and `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`. |
| **Face Relations** | *Adjacent*: Boundary = `rule` (`1px` hairline partitions); Difference = `shared` (all cells share the same newsprint ground); Alternation: Not specified; Junction = `through` (tabular row and column rules cross cleanly). *Non-adjacent*: Dominance = uniform modular cells with generous internal newsprint breathing room; Echo = repeated index-stamp and imperative-text cell structure; Balance = `symmetric` (regular column grid); Depth order: Not specified. |

## Formula & Procedural Algorithm
Broadsheet cell allocation balances terse score directives $T_i$ against generous newsprint breathing room $W_{\text{cell}}$:
$$W_{\text{cell}} = 1 - \frac{\text{Area}(T_i)}{\text{Area}(\text{Cell}_i)} \ge 0.30, \quad |L^c|_{\text{ink}} \ge \text{contrast\_floor}$$

```text
function typeset_event_score_broadsheet(scores, cols = 4):
  draw_newsprint_ground(l_star = 0.94, grain = 0.05)
  for idx, score in enumerate(scores):
    cell = grid_cell(idx, cols, border_px = 1, radius = 0)
    render_index_stamp(cell, number = idx + 1)
    render_imperative_text(cell, score.directive, min_apca = 80)
```

## Grounded References & Standards
- **Experimental Event-Score & Mail-Art Publishing**, *Instructional Typography & Hairline Broadsheet Grids*.
- **ISO 216 & Print Broadsheet Conventions**, *Modular Tabular Proportioning*.
