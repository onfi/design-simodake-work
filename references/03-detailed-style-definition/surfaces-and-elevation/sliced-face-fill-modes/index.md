# Surfaces & Elevation: Sliced-Face Fill & Edge Modes

`@references/03-detailed-style-definition/surfaces-and-elevation/sliced-face-fill-modes(fill_mode=solid_tonal, edge_mode=none, adjacency_contrast=0.04)`

## Intent & Definition
After slicing $\Omega = [0, 1]^2$ into arbitrary polygonal or arc-bounded faces $\{F_{\text{main}}, F_1, \dots, F_k\}$ (such as circle-truncated triangular sectors, oblique wedges, or strip bands) via `@references/00-aesthetics/canvas-partition-hierarchy`, every sliced face $F_j$ is an independent geometric region $\subset \Omega$ requiring explicit **interior fill** and **boundary edge treatment**. This specification defines the procedural fill operators applied to each sliced face $F_j$ before placing interior content.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fill_mode` | enum | `void_canvas \| solid_tonal \| gradient_directed \| photo_clip \| pattern_hatch` | `solid_tonal` | Interior surface fill applied to face $F_j$ clipped strictly to $\partial F_j$ |
| `edge_mode` | enum | `none \| hairline \| heavy_rule \| emissive_rim` | `none` | Stroke treatment along $\partial F_j$ (or selectively on arc $\partial F_j \cap \partial C_1$ vs. straight cuts) |
| `adjacency_contrast` | OKLCH $\Delta L$ | $0.02\text{–}0.75$ | `0.04` | Minimum perceptual lightness separation between adjacent filled faces $\dim(\partial F_i \cap \partial F_j) = 1$ |

## Formula & Procedural Algorithm
For every sliced face $F_j \subset \Omega = [0, 1]^2$ with interior $\operatorname{int}(F_j)$ and boundary $\partial F_j = \bigcup_r e_{j,r}$ (straight chords and circular arcs):
1. **Interior Fill Operator $\Phi(F_j)$** (clipped to $\chi_{F_j}(u,v) = 1$):
   - `void_canvas`: $c(u,v) = c_{\text{base}}$ (unfilled negative space).
   - `solid_tonal`: $c(u,v) = \text{oklch}(L_j, C_j, h_j)$ with $\dim(\partial F_i \cap \partial F_j) = 1 \implies |L_i - L_j| \ge \Delta L_{\min}$ or distinct hue $h_i \neq h_j$.
   - `gradient_directed`: $c(u,v) = \operatorname{lerp}\bigl(c_0, c_1, \operatorname{proj}_{\mathbf{d}_j}(u,v)\bigr)$ along face bisector $\mathbf{d}_j$ or radial distance $r = \|\mathbf{p} - \mathbf{c}\|$ from an arc center $\mathbf{c}$.
   - `photo_clip`: $c(u,v) = \mathcal{P}_k(u,v) \cdot \chi_{F_j}(u,v)$ (photographic/illustrative plate clipped directly to $\partial F_j$).
   - `pattern_hatch`: $c(u,v) = \text{pattern}(\mathbf{p} \cdot \mathbf{e}_{\parallel}, \text{freq}) \cdot \chi_{F_j}(u,v)$ (halftone, dot matrix, or parallel hatching aligned to a boundary edge).
2. **Selective Edge Operator $\Sigma(\partial F_j)$**: Apply `none`, `hairline` ($1\text{px}$), `heavy_rule` ($3\text{–}6\text{px}$), or `emissive_rim` independently to straight cut edges vs. circular arcs.

```text
function render_sliced_face(F_j, fill_mode, edge_mode, palette, media=none):
  clip_path = build_boundary_path(F_j)   // preserves straight chords & circular arcs
  if fill_mode == "void_canvas":
    fill_clipped(clip_path, palette.base)
  elif fill_mode == "solid_tonal":
    fill_clipped(clip_path, assign_adjacent_distinct_tone(F_j, palette))
  elif fill_mode == "gradient_directed":
    fill_linear_or_radial_gradient(clip_path, axis=face_bisector_or_arc_center(F_j))
  elif fill_mode == "photo_clip":
    draw_image_inside_clip(clip_path, media, fit="cover")
  elif fill_mode == "pattern_hatch":
    fill_hatch_or_halftone(clip_path, angle=longest_edge_angle(F_j))
  apply_selective_edge_stroke(F_j.edges, edge_mode)
```

## Grounded References & Standards
- **Johannes Itten**, *The Art of Color* (simultaneous contrast and adjacent-plane tonal separation).
- **W3C SVG 2 / CSS Masking Level 1**, `clipPath` and `mask` region-clipped fills, gradients, patterns, and media.
- **Andrew Somers / Myndex**, *APCA* luminance contrast preservation between face fills and interior typography.
