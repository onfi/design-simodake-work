# Style Deep-Dive: Archival Index

`@references/02-rough-visual-competition/styles/archival-index(contrast_floor=75, radius_scale=1.0)`

## Intent & Definition
- **8D Vector $\vec{V}$**: `(Whitespace: 0.42, Radius: 0px, Border: 1–3px rule, Shadow: 0px, Chroma: 0.05, TypeRatio: 1.333, Media: 0.40, Motion: 0.15)`
- Museum-like catalog index grids built from one repeated module (equal image tiles with the caption beneath, or equal full-width rows) pairing grotesque or editorial serif headings with small-caps or monospace timestamps, catalog numbers, and marginalia. Ideal for cultural institutions, design studios, fashion lookbooks, and research archives.
- **Recommended Phase 3/4 Companions**: `@references/03-detailed-style-definition/typography/swiss-objective`, `@references/03-detailed-style-definition/typography/micro-label-and-overline-metadata`.

- **Signature Colors (Main / Sub / Polarity)**: `main=#d9381e`, `sub=#1b365d`, `polarity=light`

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum body/UI luminance contrast floor |
| `radius_scale` | multiplier | $0.0$–$1.5$ | `1.0` | Corner radius multiplier (archival favors `0px`) |

## Layout Composition
| Row | Rule |
| :--- | :--- |
| **Cut** | `ortho`: `@references/00-aesthetics/canvas-partition-hierarchy(cut_family=ortho, partition_mode=modular)`. In seven measured first screens every long edge is horizontal or vertical. Five of seven repeat one equal module: a grid of equal tiles (three) or a stack of equal full-width rows (two). Visibility is `gap` between tiles or rows (four of seven); `visible rule` appears in four of seven but only under headers, around boxes and between table rows, never between two tiles. Corners are square in five of seven. Captions sit beneath the tile, outside it, in all four works with image tiles. Row and column structure via `@references/04-page-and-asset-production/layouts/archival-catalog-table-layout` and `@references/04-page-and-asset-production/layouts/case-study-hover-index-list`. |
| **Fill** | `type only` and `void` page furniture on a light ground (six of seven; one dark), with `photo` confined to the tiles (four of seven; three screens are type-only). Flat share is $0.93\text{–}0.98$ in six of seven. Three of seven are at least $92\%$ achromatic and in three more the chroma lies only inside the exhibited images; one of seven fills its rows with saturated flat `solid field` colour. `@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=void_canvas, edge_mode=hairline, adjacency_mode=shared_unified)`, `@references/03-detailed-style-definition/surfaces-and-elevation/flat-hairline-border-system`, `@references/03-detailed-style-definition/color-systems/monochromatic-achromatic`. |
| **Face Relations** | *Adjacent*: Boundary = `gap` (four of seven) or `rule` (four of seven); `overlap` never occurs. Difference = `shared` for page furniture (same ground, or a slight step for one band or sheet); image tiles are `distinct` from the ground through their content. Junction = `through` in the two full tile grids; not observable elsewhere. Alternation: row fills alternate chromatic and near-black in one of seven; otherwise Not specified. *Non-adjacent*: Dominance = none in five of seven (equal modules); a single exhibit by area in one. Echo = the same module recurs across the screen (five of seven). Balance = content flush left on open ground (four of seven) or `symmetric` (two of seven). Depth order: Not specified (no overlap). |

## Formula & Procedural Algorithm
Catalog row alignment with the title at the left, a fixed metadata rail $W_{\text{meta}}$ to its right (or beneath an image tile), and hairline dividers:
$$W_{\text{title}} = W_{\text{row}} - W_{\text{meta}} - g, \quad r_{\text{corner}} = 0\text{ px}$$

```text
function render_archival_index_row(index_id, timestamp, title, w_row, w_meta = 140):
  draw_hairline_top(w_row, color = oklch(0.82, 0.01, 75))
  draw_heading(title, x = 0, max_w = w_row - w_meta - 16)            // grotesque or serif
  draw_mono(index_id + " " + timestamp, x = w_row - w_meta, max_w = w_meta)
  // tile variant: equal tiles separated by gaps; caption and metadata go beneath each tile, never over it
```

## Grounded References & Standards
- **Awwwards & Webby Awards (2024–2026)**, *Archival & Editorial Index* winning aesthetic.
- **Josef Müller-Brockmann**, *Grid Systems in Graphic Design*.
- **Measured sample of seven first-screen captures of public archive, collection and catalogue sites (accessed 2026)**, *colour fields by area, hue and lightness distribution, edge-direction spectrum, lightness difference across field boundaries, mass centroid, container border and radius*.
