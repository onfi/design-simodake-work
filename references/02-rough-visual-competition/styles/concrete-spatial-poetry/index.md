# Style Deep-Dive: Concrete Spatial Poetry

`@references/02-rough-visual-competition/styles/concrete-spatial-poetry(contrast_floor=82, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.62, Radius: 0px, Border: 1px solid, Shadow: 0px, Chroma: 0.04, TypeRatio: 1.250, Media: 0.05, Motion: 0.25)`
- Minimalist typographic constellations where glyph placement, negative space, repetition, and rhythmic permutation on a monospaced or geometric grid carry semantic meaning without ornament.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/concrete-spatial-pattern-poetry`, `@references/03-detailed-style-definition/color-systems/monochromatic-achromatic`, `@references/04-page-and-asset-production/emphasis/whitespace-isolation-pedestal`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $\|L^c\|$ | $65$–$105$ | `82` | Minimum luminance contrast for sparse achromatic glyph constellations |
| `radius_scale` | multiplier | $0.0$–$1.0$ | `1.0` | Corner radius multiplier (strictly `0px` unornamented grid cells) |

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
