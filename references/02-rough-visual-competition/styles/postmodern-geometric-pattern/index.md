# Style Deep-Dive: Postmodern Geometric Pattern

`@references/02-rough-visual-competition/styles/postmodern-geometric-pattern(contrast_floor=70, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.24, Radius: 12px mixed, Border: 3px solid, Shadow: 6px hard-offset, Chroma: 0.30, TypeRatio: 1.414, Media: 0.40, Motion: 0.50)`
- Playful anti-functionalist aesthetic combining pastel-and-primary color clashes, terrazzo/confetti surface patterns, squiggle ornaments, and asymmetrical geometric framing with hard offset shadows. Ideal for creative agencies, lifestyle brands, and interactive editorial features.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/pastel-postmodern-clash`, `@references/03-detailed-style-definition/typography/geometric-sans-constructivist`, `@references/03-detailed-style-definition/surfaces-and-elevation/hard-offset-brutalist-shadow`, `@references/04-page-and-asset-production/layouts/expressive-spatial-layered`, `@references/04-page-and-asset-production/vectors/memphis-squiggle-confetti-pattern`, `@references/04-page-and-asset-production/vectors/geometric-grids-and-tessellations`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#0cb2c0`, `sub=#f725a0`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $60$–$100$ | `70` | Minimum luminance contrast for foreground copy over patterned cards |
| `radius_scale` | multiplier | $0.0$–$1.5$ | `1.0` | Corner radius multiplier for mixed geometric containers |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `nest` on `ortho` (solid geometric cards placed over a patterned backdrop): `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=nest, partition_mode=dominant)`; container placement via `@references/04-page-and-asset-production/layouts/expressive-spatial-layered`. Visibility: `visible rule` (`3px` solid border with `6px` hard offset shadow). |
| **Fill** | Dominant face is `pattern` (terrazzo/confetti and squiggle backdrop with capped motif density); supporting faces are `solid field` (unpatterned pastel/surface cards isolating copy) and `type only`. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=rule_heavy, adjacency_mode=strict_distinct)`, `@references/03-detailed-style-definition/color-systems/pastel-postmodern-clash`. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (solid cards sit over the patterned ground) or `gap`; Difference = `distinct` (unpatterned solid card surfaces contrast against busy background motifs); Alternation, Junction: Not specified. *Non-adjacent*: Dominance = patterned ground by area, while solid cards hold foreground copy; Echo = pastel-and-primary color clashes and geometric motifs recur; Balance = `asymmetric counterweight`; Depth order = solid cards with hard offset shadows sit above the patterned backdrop. |

## Formula & Procedural Algorithm
Pattern density $\rho_{\text{motif}}$ is capped behind text containers to preserve legibility while maximizing decorative perimeter energy:
$$\rho_{\text{motif, bg}} \le 0.35, \quad \rho_{\text{motif, card}} = 0, \quad |L^c|_{\text{card}} \ge \text{contrast\_floor}$$

```text
function render_postmodern_section(cards, palette):
  draw_squiggle_confetti_backdrop(density = 0.28, colors = palette.pastels)
  for c in cards:
    draw_solid_card(c, border_px = 3, shadow_offset = 6, bg = palette.surface)
    render_card_copy(c, min_apca = 70)
```

## Grounded References & Standards
- **Postmodern Decorative Design Movements**, *Geometric Patterning & Asymmetric Ornament*.
- **W3C**, *WCAG 2.2 AA* (solid card backing isolates text from busy background motifs).
