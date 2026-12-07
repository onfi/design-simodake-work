# Surfaces & Elevation: Sliced-Face Fill & Edge Modes

`@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=none, inset_frame=false, adjacency_mode=strict_distinct)`

## Intent & Definition
After slicing $\Omega = [0, 1]^2$ into arbitrary polygonal or arc-bounded faces $\{F_{\text{main}}, F_1, \dots, F_k\}$ (such as circle-truncated triangular sectors, oblique wedges, or strip bands) via `@references/00-aesthetics/canvas-partition-hierarchy`, every sliced face $F_j$ requires explicit **interior fill**, **secondary geometry / edge framing** (edge stroke, inner inset border, line-style switching, or inscribed sub-shapes), and an **adjacency-distinctness policy** relative to neighboring faces. **Typography placement inside or along $F_j$ is intentionally decoupled** and delegated to `@references/00-aesthetics/geometry-typography-coupling` and `@references/03-detailed-style-definition/typography-archetypes-and-scales`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fill_mode` | enum | `void_canvas \| solid_tonal \| gradient_directed \| photo_clip \| pattern_hatch` | `solid_tonal` | Interior surface fill applied strictly inside $\partial F_j$ |
| `edge_mode` | enum | `none \| hairline \| heavy_rule \| emissive_rim \| dashed \| dotted \| double` | `none` | Boundary line style along $\partial F_j$ (selectable per straight vs. arc edge) |
| `inset_frame` | boolean / length | `false` or $4\text{–}24\text{px}$ | `false` | Draws a secondary inner frame along $\partial\operatorname{inset}(F_j, d_{\text{in}})$ inside the face |
| `adjacency_mode` | enum | `strict_distinct \| tonal_step \| shared_unified` | `strict_distinct` | Whether adjacent faces ($\dim(\partial F_i \cap \partial F_j)=1$) must differ in fill/pattern or share a ground separated by edges |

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
| **3. Adjacency Rule** | Distinct / Tonal / Unified | `strict_distinct` ($\Phi(F_i) \neq \Phi(F_j)$), `tonal_step` ($\Delta L \ge 0.04$), or `shared_unified` (edge-separated) |
| **4. Typography (Separate)** | Face-Coupled Text | Delegated to `@references/00-aesthetics/geometry-typography-coupling` & `typography-archetypes-and-scales` |

## Formula & Procedural Algorithm
For every sliced face $F_j \subset \Omega = [0, 1]^2$ with boundary $\partial F_j$ and optional inner inset boundary $\partial F_j^{\text{in}} = \partial\operatorname{inset}(F_j, d_{\text{in}})$:
$$\mathcal{S}(F_j) = \bigl(\Phi(F_j),\; \Sigma(\partial F_j),\; \Sigma_{\text{in}}(\partial F_j^{\text{in}}),\; \Psi_{\text{sub}}(F_j)\bigr)$$
with adjacency constraint for `strict_distinct`:
$$\dim(\partial F_i \cap \partial F_j) = 1 \implies \bigl(\Phi(F_i),\, L_i\bigr) \neq \bigl(\Phi(F_j),\, L_j\bigr) \;\land\; |L_i - L_j| \ge 0.04$$

```text
function compose_sliced_face_surface(F_j, neighbors, fill_mode, edge_mode, line_style, inset_d, sub_shape, adjacency_mode, palette):
  if adjacency_mode == "strict_distinct":
    fill_mode, tone = pick_distinct_from_neighbors(neighbors, fill_mode, palette, min_dL=0.04)
  clip_path = build_boundary_path(F_j)   // preserves straight chords & circular arcs
  apply_interior_fill(clip_path, fill_mode, tone)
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
