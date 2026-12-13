# Style Deep-Dive: Stepped New Wave Typography

`@references/02-rough-visual-competition/styles/stepped-new-wave-type(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.32, Radius: 0px, Border: 2px stepped rule, Shadow: 0px, Chroma: 0.18, TypeRatio: 1.500, Media: 0.25, Motion: 0.40)`
- Disciplined yet rebellious post-modernist typography that breaks the rigid modernist grid through stepped baselines, letterspaced display lines, heavy geometric rule bars, and rhythmic scale jumps. Ideal for architectural monographs, design studios, and typographic exhibitions.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/stepped-and-tilted-baseline-type`, `@references/03-detailed-style-definition/spacing-and-grid-systems/twelve-column-swiss-modular`, `@references/03-detailed-style-definition/color-systems/monochrome-plus-single-signal`, `@references/03-detailed-style-definition/surfaces-and-elevation/thick-structural-bar-rule-framing`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`, `@references/04-page-and-asset-production/vectors/thick-geometric-rule-dividers`, `@references/04-page-and-asset-production/motion-and-interaction/stepped-stop-motion-frame-snap`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#141414`, `sub=#0078bf`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $60$–$105$ | `75` | Minimum luminance contrast for stepped type and rule bars |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (orthogonal bars stay `0px`) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho` with `strip` (modular grid units with stepped horizontal indents and heavy geometric rule bars): `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=dominant)`; column rhythm via `@references/03-detailed-style-definition/spacing-and-grid-systems/twelve-column-swiss-modular` and `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`. Visibility: `visible rule` (heavy stepped rule bars of varying thickness) and `gap` (open modular grid space). |
| **Fill** | Dominant face is `void`; supporting faces are `type only` (stepped-baseline letterspaced display lines) and `solid field` (heavy geometric rule bars), colored via `@references/03-detailed-style-definition/color-systems/monochrome-plus-single-signal`. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=rule_heavy, adjacency_mode=shared_unified)`. |
| **Face Relations** | *Adjacent*: Boundary = `rule` (heavy geometric rule bars) or `gap`; Difference = `shared` (text and rules sit on a unified ground); Alternation = line weight alternates between bold and regular across stepped lines; Junction: Not specified. *Non-adjacent*: Dominance = open ground by area; Echo = stepped indents and rule bars repeat rhythmically down the column; Balance, Depth order: Not specified. |

## Formula & Procedural Algorithm
Stepped baseline progression shifts each line $i$ by horizontal indent $\Delta x_i$ and tracking $\tau_i$ locked to a modular grid unit $u$:
$$\Delta x_i = (i \bmod M) \cdot 2u, \quad \tau_i \in [0.05\text{ em}, 0.25\text{ em}]$$

```text
function render_stepped_new_wave(lines, grid_unit = 16):
  for i, line in enumerate(lines):
    indent = (i % 4) * (2 * grid_unit)
    weight = 700 if i % 2 == 0 else 400
    draw_type_line(line, x = indent, weight = weight, tracking_em = 0.12)
    draw_rule_bar(x = indent, thickness_px = (i % 3) * 4 + 2)
```

## Grounded References & Standards
- **Late-20th-Century Typographic New Wave**, *Grid Subversion, Stepped Baselines & Rule Bars*.
- **Swiss Modular Grid Principles**, *Proportional Unit Alignment*.
