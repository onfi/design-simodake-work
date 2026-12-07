# Style Deep-Dive: Dark Luxury Obsidian

`@references/02-rough-visual-competition/styles/dark-luxury-obsidian(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.44, Radius: 2px, Border: 1px hairline, Shadow: 0px 24px 48px deep, Chroma: 0.03, TypeRatio: 1.414, Media: 0.45, Motion: 0.25)`
- Ultra-refined nocturnal aesthetic built on deep obsidian grounds (`L < 0.14`), subtle specular rim-lighting, whisper-thin champagne or silver hairlines, and restrained serif-plus-sans typography.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/surfaces-and-elevation/liquid-glass-specular-refraction`, `@references/03-detailed-style-definition/color-systems/dark-first-luminance`, `@references/04-page-and-asset-production/motion-and-interaction/smooth-inertia-scroll-damping`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $65$–$105$ | `75` | Minimum luminance contrast for ivory/silver text on obsidian |
| `radius_scale` | multiplier | $0.0$–$1.5$ | `1.0` | Corner radius multiplier (crisp `2px`–`4px` architectural edges) |

## Formula & Procedural Algorithm
Nocturnal surface ladder $L_k$ with 1px top-edge specular rim highlight:
$$L_{\text{base}} = 0.10, \quad L_{\text{card}} = 0.14, \quad \text{Rim}_{\text{top}} = \text{oklch}(0.92, 0.01, 85, \alpha = 0.12)$$

```text
function render_obsidian_surface(w, h, radius_scale = 1.0):
  r = 2 * radius_scale
  draw_rounded_rect(w, h, radius = r, fill = oklch(0.14, 0.005, 260))
  draw_top_specular_edge(w, radius = r, color = oklch(0.92, 0.01, 85, 0.12))
  draw_ivory_text(color = oklch(0.93, 0.01, 85))
```

## Grounded References & Standards
- **APCA Dark-Mode Contrast Standards**, *Preventing Halation on Near-Black Grounds*.
- **Architectural & Horological Luxury Design**, *Specular Rim Lighting & Restraint*.
