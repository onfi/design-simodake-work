# Style Deep-Dive: Stepped New Wave Typography

`@references/02-rough-visual-competition/styles/stepped-new-wave-type(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.32, Radius: 0px, Border: 2px stepped rule, Shadow: 0px, Chroma: 0.18, TypeRatio: 1.500, Media: 0.25, Motion: 0.40)`
- Disciplined yet rebellious post-modernist typography that breaks the rigid modernist grid through stepped baselines, letterspaced display lines, heavy geometric rule bars, and rhythmic scale jumps. Ideal for architectural monographs, design studios, and typographic exhibitions.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/stepped-and-tilted-baseline-type`, `@references/03-detailed-style-definition/spacing-and-grid-systems/twelve-column-swiss-modular`, `@references/04-page-and-asset-production/vectors/thick-geometric-rule-dividers`, `@references/04-page-and-asset-production/motion-and-interaction/stepped-stop-motion-frame-snap`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $60$–$105$ | `75` | Minimum luminance contrast for stepped type and rule bars |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (orthogonal bars stay `0px`) |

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
