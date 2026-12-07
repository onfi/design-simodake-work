# Style Deep-Dive: Anti-Design & Radical Experimental

`@references/02-rough-visual-competition/styles/anti-design-experimental(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.22, Radius: 0px, Border: 2px raw, Shadow: 0px, Chroma: 0.26, TypeRatio: 1.618, Media: 0.40, Motion: 0.70)`
- Intentional structural subversion: asymmetric overlapping blocks, exposed raw grid lines, oversized colliding typography, and playable unconventional hero canvases—while keeping core navigation accessible. Ideal as the **1–2 bold/edgy options** in Phase 2 for indie studios, music/fashion, and challenger brands.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (`0px` raw edges) |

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
