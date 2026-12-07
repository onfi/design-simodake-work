# Style Deep-Dive: Art Deco Gilded Symmetry

`@references/02-rough-visual-competition/styles/art-deco-gilded-symmetry(contrast_floor=70, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.32, Radius: 0px, Border: 1.5px double, Shadow: 0px, Chroma: 0.12, TypeRatio: 1.500, Media: 0.35, Motion: 0.20)`
- Bilateral symmetry, stepped ziggurat borders, sunburst motifs, and metallic gold-on-obsidian or emerald-and-brass palettes evoking 1920s architectural ornamentation and luxury hospitality.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/surfaces-and-elevation/flat-hairline-border-system`, `@references/03-detailed-style-definition/typography/editorial-serif-contrast`, `@references/04-page-and-asset-production/emphasis/radial-spotlight-hover-glow`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$105$ | `70` | Minimum luminance contrast for gold/brass text on dark grounds |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (stepped chamfered corners favored) |

## Formula & Procedural Algorithm
Stepped ziggurat corner chamfer $c_k$ across $n$ concentric frames with metallic gold chroma $C_{\text{gold}} = 0.12$:
$$c_k = c_0 + k \cdot \Delta c, \quad \text{Gold} = \text{oklch}(0.78, 0.12, 85)$$

```text
function draw_art_deco_frame(w, h, steps = 3, delta_c = 8):
  for k in 0 .. steps - 1:
    inset = k * delta_c
    draw_chamfered_rect(x = inset, y = inset, w = w - 2*inset, h = h - 2*inset,
                        stroke = oklch(0.78, 0.12, 85), stroke_w = 1.5)
  center_symmetric_heading(tracking = "+0.12em", uppercase = true)
```

## Grounded References & Standards
- **1925 Exposition Internationale des Arts Décoratifs**, *Stepped Geometry & Bilateral Symmetry*.
- **APCA Contrast Guidelines**, *Metallic & Low-Chroma Accent Legibility on Dark Surfaces*.
