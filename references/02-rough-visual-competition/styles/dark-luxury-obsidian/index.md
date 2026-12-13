# Style Deep-Dive: Dark Luxury Obsidian

`@references/02-rough-visual-competition/styles/dark-luxury-obsidian(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.44, Radius: 2px, Border: 1px hairline, Shadow: 0px 24px 48px deep, Chroma: 0.03, TypeRatio: 1.414, Media: 0.45, Motion: 0.25)`
- Ultra-refined nocturnal aesthetic built on deep obsidian grounds (`L < 0.14`), subtle specular rim-lighting, whisper-thin champagne or silver hairlines, and restrained serif-plus-sans typography.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/surfaces-and-elevation/liquid-glass-specular-refraction`, `@references/03-detailed-style-definition/color-systems/dark-first-luminance`, `@references/03-detailed-style-definition/typography/editorial-serif-contrast`, `@references/04-page-and-asset-production/layouts/centered-product-showcase-hero`, `@references/04-page-and-asset-production/motion-and-interaction/smooth-inertia-scroll-damping`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#d4af6a`, `sub=#26262b`, `polarity=dark`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $65$–$105$ | `75` | Minimum luminance contrast for ivory/silver text on obsidian |
| `radius_scale` | multiplier | $0.0$–$1.5$ | `1.0` | Corner radius multiplier (crisp `2px`–`4px` architectural edges) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=dominant)`; architectural rectangular containers with crisp `2px`–`4px` corners over a deep obsidian ground, edged by a `visible rule` (`1px` top-edge champagne or silver specular hairline). Partition ratios via `@references/04-page-and-asset-production/layouts/centered-product-showcase-hero` (or other Phase 4 orthogonal layouts). |
| **Fill** | Dominant face = `solid field` (deep obsidian ground $L_{\text{base}} = 0.10$); supporting faces = `solid field` elevated cards ($L_{\text{card}} = 0.14$) with top-edge specular rim and ivory/silver `type only`. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=hairline, adjacency_mode=tonal_step)`, `@references/03-detailed-style-definition/surfaces-and-elevation/liquid-glass-specular-refraction`, `@references/03-detailed-style-definition/color-systems/dark-first-luminance`. |
| **Face Relations** | *Adjacent*: Boundary = `rule` (`1px` top-edge specular hairline) or `gap` between containers. Difference = `step` (nocturnal luminance ladder $L_{\text{base}} = 0.10 \to L_{\text{card}} = 0.14$). Alternation, Junction: Not specified. *Non-adjacent*: Dominance = deep obsidian ground by area, with restrained serif/sans display type and media as focal accents. Depth order = cards sit above the obsidian base ground, lifted by deep ambient shadow. Echo, Balance: Not specified. |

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
