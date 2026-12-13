# Style Deep-Dive: Dada Anti-Order Collage

`@references/02-rough-visual-competition/styles/dada-anti-order-collage(contrast_floor=70, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.15, Radius: 0px, Border: 1px dashed, Shadow: 2px 2px 0px, Chroma: 0.18, TypeRatio: 1.778, Media: 0.55, Motion: 0.65)`
- Deliberately anti-hierarchical photomontage and ransom-note typographic collisions combining disparate typefaces, rotated clippings, rough paper edges, and absurdist spatial juxtaposition.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`, `@references/03-detailed-style-definition/typography/ransom-cutout-mixed-font`, `@references/03-detailed-style-definition/spacing-and-grid-systems/broken-deconstructed-overlap-grid`, `@references/04-page-and-asset-production/layouts/dada-anti-grid-cutout-layout`, `@references/04-page-and-asset-production/motion-and-interaction/jitter-frame-title-sequence`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#141414`, `sub=#c92a2a`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $60$–$100$ | `70` | Minimum luminance contrast for cutout text strips against collage layers |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (torn or sharp scissor-cut edges favored) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `nest` with `diag` (free-angle scissor-cut and torn clippings overlapping in an anti-hierarchical field): `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=nest, partition_mode=dominant)`; collision placement via `@references/03-detailed-style-definition/spacing-and-grid-systems/broken-deconstructed-overlap-grid` and `@references/04-page-and-asset-production/layouts/dada-anti-grid-cutout-layout`. Visibility: `visible rule` (`1px` dashed clipping borders with `2px` hard shadow). |
| **Fill** | Dominant face is `photo` (photomontage clippings) and `type only` (disparate mixed-face ransom-note strips) over a `solid field` warm newsprint paper ground (`@references/03-detailed-style-definition/color-systems/editorial-warm-paper-ink`). `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=photo_clip, edge_mode=rule_hairline, adjacency_mode=strict_distinct)`. |
| **Face Relations** | *Adjacent*: Boundary = `overlap` (fragments collide and layer across arbitrary angles); Difference = `distinct` (adjacent clippings deliberately switch typeface family and scale); Alternation = successive fragments enforce distinct font families; Junction: Not specified. *Non-adjacent*: Dominance, Echo, Balance: Not specified (deliberately anti-hierarchical); Depth order = sequential z-index stacking of overlapping clippings. |

## Formula & Procedural Algorithm
Controlled stochastic collision perturbs each fragment $k$ in angle $\delta\theta_k \in [-18^\circ, +18^\circ]$, z-index overlap, and font family $F_k$:
$$F_k \neq F_{k-1}, \quad \delta\theta_k = \text{seeded\_rand}(-18^\circ, +18^\circ), \quad \text{scale}_k \in [0.85, 2.40]$$

```text
function assemble_dada_collage(fragments, seed = 42):
  rng = init_rng(seed)
  for k, frag in enumerate(fragments):
    tilt = rng.uniform(-18, 18)
    font = select_distinct_face(prev_font, pool = ["serif", "condensed-sans", "slab", "mono"])
    draw_cutout_clipping(frag, rotate = tilt, z = k, border = "1px dashed #222222")
    prev_font = font
```

## Grounded References & Standards
- **Early 20th-Century Photomontage & Anti-Art Typography**, *Chance Operations & Typographic Collision*.
- **APCA Contrast Guidelines**, *Legibility of Mixed-Scale Cutout Labels Over Textured Grounds*.
