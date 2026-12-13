# Style Deep-Dive: Concrete Spatial Poetry

`@references/02-rough-visual-competition/styles/concrete-spatial-poetry(contrast_floor=82, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.62, Radius: 0px, Border: 0px, Shadow: 0px, Chroma: 0.04, TypeRatio: 1.250, Media: 0.05, Motion: 0.25)`
- Minimalist typographic constellations where glyph placement, negative space, repetition, and rhythmic permutation on a monospaced or geometric grid carry semantic meaning without ornament.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/concrete-spatial-pattern-poetry`, `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids`, `@references/04-page-and-asset-production/emphasis/whitespace-isolation-pedestal`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#141414`, `sub=#d62828`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $65$–$105$ | `82` | Minimum luminance contrast for sparse achromatic glyph constellations |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (strictly `0px` unornamented grid cells) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | No partition: all four measured works carry type on one undivided ground with no drawn rule (visibility = `invisible`). Rows follow an axis-aligned lattice, `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=undivided)`, in three of four (a monospaced typewriter lattice in two); one sets its words around a circle, each rotated to the tangent (`polar`). The text mass as a whole forms a geometric figure (ring, disc, or joined rectangular bands) in three of four and a plain corner block in one. The sample is small (four works, one of them a 1920s precursor). Lattice module placement and ratios via `@references/04-page-and-asset-production/layouts/orthogonal-modular-grids` and `@references/04-page-and-asset-production/canvas-partition-catalog`. |
| **Fill** | `type only` on a `void` ground in all four measured works: dark type on white or pale grey, fully achromatic, with the ground holding at least $89\%$ of the area in three of four. `photo`, `solid field`, `gradient`: absent from the sample; the only texture is the type itself, varied in density by spacing or overstrike in two. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=none, adjacency_mode=shared_unified)`, `@references/03-detailed-style-definition/color-systems/monochromatic-achromatic`. |
| **Face Relations** | *Adjacent*: no adjacent faces; the single ground is `shared` by all tokens. Boundary = `overlap` once (overstruck characters); Alternation, Junction: Not specified. *Non-adjacent*: Dominance = the empty ground by area; within the text, density (spacing or overstrike) rather than size. Echo = one word or character repeated many times (three of four). Balance = `radial` in two of four (ring, disc; mass centroid at the centre) and `asymmetric counterweight` in two (a block held in one corner; bands up and to one side). Depth order: Not specified. |

## Formula & Procedural Algorithm
Each glyph or word token occupies an integer coordinate $(c, r)$ on a uniform $M \times N$ monospaced lattice with whitespace ratio $W_{\text{void}} \ge 0.55$:
$$x_{c,r} = x_0 + c \cdot \Delta x_{\text{mono}}, \quad y_{c,r} = y_0 + r \cdot \Delta y_{\text{line}}, \quad \text{token}(c, r) = \Pi_{c,r}(\text{lexicon})$$

```text
function render_concrete_constellation(grid_cols, grid_rows, lexicon):
  fill_canvas(oklch(0.98, 0.002, 90))
  for r in 0 .. grid_rows - 1:
    for c in 0 .. grid_cols - 1:
      if constellation_mask(c, r):
        glyph = permute_token(lexicon, c, r)
        draw_monospace_glyph(glyph, x = c * cell_w, y = r * cell_h, color = "#111111")
```

## Grounded References & Standards
- **Mid-Century Concrete Poetry & Spatial Typography**, *Non-Linear Lattice Permutation & Semantic Whitespace*.
- **W3C CSS Grid & Monospace Metrics**, *Character-Cell Alignment (`ch` / `lh` Units)*.
- **Measured sample of four small reproductions (one ring poem, one anthology cover, one typewriter poem, one 1920s typewriter composition) from an open image repository; weak evidence**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid*.
