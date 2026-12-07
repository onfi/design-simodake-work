# Layout: Editorial Colophon Mega-Footer

`@references/04-page-and-asset-production/layouts/editorial-colophon-mega-footer(cols=5, colophon_span=2, pad_y=80px)`

## Intent & Definition
Multi-column closing band combining an editorial colophon or brand statement across leading columns with structured navigation groups, legal metadata, and newsletter capture.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cols` | integer | $4\text{–}6$ | `5` | Total grid columns in the footer band |
| `colophon_span` | columns | $1\text{–}3$ | `2` | Column span reserved for the colophon statement |
| `pad_y` | length | $48\text{–}120\text{px}$ | `80px` | Top and bottom vertical padding |

## Formula & Procedural Algorithm
1. **Stage 1 — Cake-Cut Canvas Partition** (`@references/00-aesthetics/canvas-partition-hierarchy`): On $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$, $\tilde{g} = g / W$, $\tilde{p}_y = \text{pad\_y} / H$, and unit column $\tilde{u} = \frac{1 - \tilde{g}(C - 1)}{C}$, orthogonal boundary-to-boundary cuts $\Gamma_{\text{ortho}} = \{v = \tilde{p}_y,\, v = 1 - \tilde{p}_y,\, u = k(\tilde{u} + \tilde{g})\}$ ($k \in \{s, \dots, C-1\}$) slice $\Omega$ into the dominant colophon statement face $F_{\text{main}} = R_{\text{colophon}} = [0, w_c] \times [\tilde{p}_y, 1 - \tilde{p}_y]$ ($w_c = s\tilde{u} + (s-1)\tilde{g}$, $\mu(F_{\text{main}}) \in [0.45, 0.72]$) and $k \in [2, 5]$ subordinate faces ($C - s$ navigation columns $R_{\text{nav}, k}$ plus top/bottom legal & padding bands). Across consecutive scroll frames $\Omega_n, \Omega_{n+1}$, the $25\%$ overlap preserves vertical column seam continuity:
   $$\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$$
2. **Stage 2 — Face Capacity & Content Packing** (`@references/00-aesthetics/face-capacity-and-content-packing`): `compute_face_capacity(F_i)` assigns `Paragraph+CTA` to $F_{\text{main}}$ (editorial colophon + newsletter capture), `Compact-Label+CTA` to navigation columns $R_{\text{nav}, k}$, and `Micro-Badge` to legal metadata bands.
3. **Stage 3 — Geometry–Typography–Media Coupling** (`@references/00-aesthetics/geometry-typography-coupling`): Decouple $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$: $\mathcal{G}$ holds top/bottom horizontal rules and column dividers; $\mathcal{P}$ holds optional clipped colophon emblem inside $F_{\text{main}}$; $\mathcal{T}$ places unboxed colophon prose and navigation lists (`fill=none, border=none`, `mode=horizontal`, $0^\circ$).

```text
function layout_colophon_footer(W, H, C, s, g, pad_y, prev_exit_cuts = []):
  # Stage 1: Orthogonal Cake-Cut Partition
  g_norm, py = g / W, pad_y / H
  u_norm = (1 - g_norm * (C - 1)) / C
  wc = s * u_norm + (s - 1) * g_norm
  v_cuts = [k * (u_norm + g_norm) for k in range(s, C)]
  cuts = ortho_cuts(Omega=[0,1]^2, h_cuts=[py, 1 - py], v_cuts=v_cuts, entry_cuts=prev_exit_cuts)
  faces = planar_subdivision(Omega, cuts)
  F_main = argmax(faces, key=area)   // mu(F_main) in [0.45, 0.72]

  # Stage 2: Face Capacity & Role Assignment
  capacities = { f.id: compute_face_capacity(f, W, H) for f in faces }

  # Stage 3: G perpendicular P perpendicular T
  G_rules = cuts
  P_emblem = clip_media_to_faces([F_main], role="colophon_mark")
  T_footer = couple_naked_typography(faces, mode="horizontal", fill=none, border=none)
  exit_cuts = extract_bottom_boundary_intersections(cuts, v=1.0)
  return { faces, capacities, G_rules, P_emblem, T_footer, exit_cuts }
```

## Grounded References & Standards
- **Jan Tschichold**, *The Form of the Book* (Colophon & Closing Proportions).
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
