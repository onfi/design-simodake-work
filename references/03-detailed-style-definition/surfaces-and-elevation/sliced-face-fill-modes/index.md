# Surfaces & Elevation: Sliced-Face Fill & Edge Modes

`@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=none, inset_frame=false, adjacency_mode=strict_distinct)`

## Intent & Definition
After slicing $\Omega = [0, 1]^2$ into arbitrary polygonal or arc-bounded faces $\{F_{\text{main}}, F_1, \dots, F_k\}$ (such as circle-truncated triangular sectors, oblique wedges, or strip bands) via `@references/00-aesthetics/canvas-partition-hierarchy`, every sliced face $F_j$ requires explicit **interior fill**, **secondary geometry / edge framing** (edge stroke, inner inset border, line-style switching, or inscribed sub-shapes), and an **adjacency-distinctness policy** relative to neighboring faces. This reference defines how each `adjacency_mode` value colors neighboring faces; which value applies is supplied by the caller as an argument. **Typography placement inside or along $F_j$ is intentionally decoupled** and delegated to `@references/00-aesthetics/geometry-typography-coupling` and `@references/03-detailed-style-definition/typography-archetypes-and-scales`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fill_mode` | enum | `void_canvas \| solid_tonal \| gradient_directed \| photo_clip \| pattern_hatch` | `solid_tonal` | Interior surface fill applied strictly inside $\partial F_j$ |
| `edge_mode` | enum | `none \| hairline \| heavy_rule \| emissive_rim \| dashed \| dotted \| double` | `none` | Boundary line style along $\partial F_j$ (selectable per straight vs. arc edge) |
| `inset_frame` | boolean / length | `false` or $4\text{–}24\text{px}$ | `false` | Draws a secondary inner frame along $\partial\operatorname{inset}(F_j, d_{\text{in}})$ inside the face |
| `adjacency_mode` | enum | `strict_distinct \| tonal_step \| shared_unified` | `strict_distinct` | How adjacent faces ($\dim(\partial F_i \cap \partial F_j)=1$) are told apart: different fill (kind, hue, or content) plus a lightness step; same fill with a lightness step only; or one shared fill separated by an edge stroke or a gap of ground |

`fill_mode` names the fill kind of the face being composed; a caller with several kinds of face (e.g. photographs set on a paper ground) invokes this reference once per kind. Two adjacent `void_canvas` faces show the same base ground, so that pair is always treated as `shared_unified` whatever mode is passed, and the spacing between their contents counts as its gap.

## 5-Axis Composition Matrix (Phase 3 & Phase 4 Technique Proposals)
Combine one option from each axis below to compose a distinct surface treatment for any sliced face $F_j$:

| Axis | Option / Strategy | Phase 3 / Phase 4 Reference Proposals |
| :--- | :--- | :--- |
| **1. Interior Fill ($\Phi$)** | Solid / Tonal | `@references/03-detailed-style-definition/color-spaces-and-archetypes`, `color-systems/*` |
| **1. Interior Fill ($\Phi$)** | Directed / Radial Gradient | `gradient_directed` along face bisector or arc center |
| **1. Interior Fill ($\Phi$)** | Pattern / Texture / Hatch | `@references/04-page-and-asset-production/vectors/dot-matrix-and-crosshair-backdrop`, `geometric-grids-and-tessellations`, `fractal-noise-paper-grain-filter`, `generative-lissajous-and-guilloche`, `barcode-and-warning-hazard-stripes`, `@references/03-detailed-style-definition/surfaces-and-elevation/blind-emboss-and-raw-pulp-stock` |
| **1. Interior Fill ($\Phi$)** | Photo / Illustration Clip | `@references/04-page-and-asset-production/illustration-archetypes`, `image-sourcing-licensing-and-generation` |
| **1. Interior Fill ($\Phi$)** | Void / Negative Space | `void_canvas` (base ground) |
| **2. Edge & Inset Framing ($\Sigma$)** | Edge Stroke & Line Style | `@references/03-detailed-style-definition/surfaces-and-elevation/flat-hairline-border-system`, `neon-glow-border-emission` (`solid \| dashed \| dotted \| double`) |
| **2. Edge & Inset Framing ($\Sigma$)** | Inner Inset Frame ($\partial\operatorname{inset}(F_j, d_{\text{in}})$) | `@references/04-page-and-asset-production/vectors/decorative-corner-brackets-and-ticks`, `@references/03-detailed-style-definition/surfaces-and-elevation/concentric-corner-radius-nesting` |
| **2. Edge & Inset Framing ($\Sigma$)** | Inscribed Sub-Shapes | `@references/04-page-and-asset-production/vectors/constructivist-wedge-and-circle`, `classic-column-and-arch-silhouette` |
| **3. Adjacency Rule** | Distinct / Tonal / Unified | `strict_distinct` ($\Phi(F_i) \neq \Phi(F_j)$ and $|\Delta L| \ge 0.04$), `tonal_step` ($\Phi(F_i) = \Phi(F_j)$ and $|\Delta L| \ge 0.04$), or `shared_unified` (same fill and tone; requires `edge_mode` $\neq$ `none` or a gap of ground between the faces) |
| **4. Typography (Separate)** | Face-Coupled Text | Delegated to `@references/00-aesthetics/geometry-typography-coupling` & `typography-archetypes-and-scales` |

## Formula & Procedural Algorithm
For every sliced face $F_j \subset \Omega = [0, 1]^2$ with boundary $\partial F_j$ and optional inner inset boundary $\partial F_j^{\text{in}} = \partial\operatorname{inset}(F_j, d_{\text{in}})$:
$$\mathcal{S}(F_j) = \bigl(\Phi(F_j),\; \Sigma(\partial F_j),\; \Sigma_{\text{in}}(\partial F_j^{\text{in}}),\; \Psi_{\text{sub}}(F_j)\bigr)$$
The interior fill is the pair $\Phi(F_j) = (\kappa_j, \chi_j)$ of fill kind $\kappa_j$ (the `fill_mode` value) and fill content $\chi_j$ (hue and chroma of a solid field, the stops of a gradient, the image, or the pattern motif); mean lightness $L_j$ is measured separately. Two faces of the same kind therefore differ in $\Phi$ as soon as their hue or content differs. The adjacency constraint for `strict_distinct` is:
$$\dim(\partial F_i \cap \partial F_j) = 1 \implies \Phi(F_i) \neq \Phi(F_j) \;\land\; |L_i - L_j| \ge 0.04$$
`tonal_step` keeps $\Phi(F_i) = \Phi(F_j)$ with $|L_i - L_j| \ge 0.04$; `shared_unified` keeps both equal and requires a separator: $\Sigma(\partial F_i \cap \partial F_j) \neq$ `none`, or a gap of ground between the two faces. A pair with $\kappa_i = \kappa_j =$ `void_canvas` is exempt from the first two constraints and follows `shared_unified`.

```text
function compose_sliced_face_surface(F_j, neighbors, fill_mode, edge_mode, line_style, inset_d, sub_shape, adjacency_mode, palette):
  rivals = [n for n in neighbors if not (fill_mode == "void_canvas" and n.fill_mode == "void_canvas")]   // void pairs share the ground
  if adjacency_mode == "strict_distinct":
    content, tone = pick_distinct_from_neighbors(rivals, fill_mode, palette, min_dL=0.04)   // keeps the fill kind; varies hue or content, then lightness
  else if adjacency_mode == "tonal_step":
    content, tone = pick_stepped_tone(rivals, fill_mode, palette, min_dL=0.04)              // same hue or content; lightness step only
  else if adjacency_mode == "shared_unified":
    content, tone = shared_fill(neighbors, fill_mode, palette)
    assert edge_mode != "none" or separated_by_gap(F_j, neighbors)
  clip_path = build_boundary_path(F_j)   // preserves straight chords & circular arcs
  apply_interior_fill(clip_path, fill_mode, content, tone)
  if edge_mode != "none":
    stroke_boundary(F_j.edges, style=line_style, weight=edge_mode)
  if inset_d > 0:
    stroke_boundary(inset_polygon(F_j, inset_d), style=line_style, weight="hairline")
  if sub_shape != none:
    place_inscribed_vector(F_j, sub_shape)
```

## Grounded References & Standards
- **Johannes Itten**, *The Art of Color* (simultaneous contrast and adjacent-plane tonal separation).
- **W3C SVG 2 / CSS Masking Level 1**, `clipPath` and `mask` region-clipped fills, gradients, patterns, and media.
- **Andrew Somers / Myndex**, *APCA* luminance contrast preservation between face fills and interior typography.
