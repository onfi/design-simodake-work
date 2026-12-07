# Layout: Full-Bleed Interactive Canvas

`@references/04-page-and-asset-production/layouts/full-bleed-interactive-canvas(hud_share_max=0.12, hud_inset=24px, hud_count=3, contrast_floor=75)`

## Intent & Definition
One generative or interactive rendering surface fills the whole first frame from edge to edge, and a small number of floating overlay elements (title, controls, status) sit above it near the corners. The surface is the content; the overlay is kept small enough that the surface stays readable as one undivided field.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `hud_share_max` | area ratio $\mu$ | $0.04\text{–}0.18$ | `0.12` | Largest total share of the frame that overlay elements may cover |
| `hud_inset` | length | $16\text{–}40\text{px}$ | `24px` | Distance of every overlay element from the frame edge |
| `hud_count` | integer | $1\text{–}4$ | `3` | Number of overlay elements, each anchored to a different corner or edge midpoint |
| `contrast_floor` | APCA $\|L^c\|$ | $60\text{–}105$ | `75` | Minimum luminance contrast of overlay text against the surface beneath it |

## Formula & Procedural Algorithm
On $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH)$) with normalized insets $d_u = \text{hud\_inset} / W$ and $d_v = \text{hud\_inset} / H$, apply the 3-stage pipeline:
1. **Stage 1 — Canvas Partition (`@references/00-aesthetics/canvas-partition-hierarchy`)**: `partition_mode=undivided`: $\Gamma_{\text{style}} = \emptyset$ and the rendering surface is the single ground face $F_{\text{main}} = \Omega$. Overlay elements are closed `nest` frames $R_{\text{hud}, i}$ anchored at distinct points of the inset rectangle $\Omega^{\text{in}} = [d_u, 1 - d_u] \times [d_v, 1 - d_v]$ (corners first, then edge midpoints), pairwise disjoint, with
   $$\sum_{i=1}^{n} \mu(R_{\text{hud}, i}) \le \text{hud\_share\_max}, \qquad R_{\text{hud}, i} \cap R_{\text{hud}, j} = \emptyset \ (i \neq j)$$
   The frame is one viewport tall; content below it starts on a full-width horizontal seam cut $v = 1$, which satisfies the Web scroll-overlap ($25\%$) seam continuity.
2. **Stage 2 — Face Capacity (`@references/00-aesthetics/face-capacity-and-content-packing`)**: `compute_face_capacity(R_hud_i, W, H)` caps each overlay element at `"Compact-Label+CTA"` or `"Micro-Badge"`; interactive controls keep a $44\text{ px}$ target. No paragraph-tier text is placed on the surface.
3. **Stage 3 — $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$ Coupling (`@references/00-aesthetics/geometry-typography-coupling`)**: The live surface occupies $\mathcal{P}$ across all of $\Omega$, optional overlay outlines reside in $\mathcal{G}$, and unboxed overlay text $T_j \in \mathcal{T}$ uses `mode=horizontal` ($0^\circ$) with APCA $|L^c| \ge$ `contrast_floor`, measured against the darkest and the lightest state the surface can reach beneath it. Under a reduced-motion preference the surface renders one static frame and the overlay is unchanged. Overlay anchoring follows `@references/00-layout-primitives/imposter`; the full-height frame follows `@references/00-layout-primitives/cover`.

```text
function layout_interactive_canvas(hud_items, W, H, hud_share_max, hud_inset, contrast_floor, reduced_motion=false):
  part = slice_canvas_like_cake(W, H, partition_mode="undivided")
  d_u, d_v = hud_inset / W, hud_inset / H
  anchors = [(d_u, d_v), (1 - d_u, d_v), (d_u, 1 - d_v), (1 - d_u, 1 - d_v)]   // corners; edge midpoints follow if needed
  placed = []
  for i, item in enumerate(hud_items):
    R = rect_anchored_at(anchors[i], item.w, item.h)       // grows inward from its anchor
    cap = compute_face_capacity(R, W, H)
    T_i = couple_naked_typography(R, item.label, mode="horizontal", d0=0.018, tau_deg=0.0)
    assert apca_min_over_surface_states(T_i, R) >= contrast_floor
    placed.append({ rect: scale(R, W, H), capacity: cap, T: T_i })
  assert pairwise_disjoint([p.rect for p in placed])
  assert sum(area(p.rect) for p in placed) / (W * H) <= hud_share_max
  surface = { rect: (0, 0, W, H), animate: not reduced_motion }
  return { part: part, surface: surface, hud: placed }
```

## Grounded References & Standards
- **WHATWG HTML Living Standard**, the `canvas` element (bitmap rendering surface and its fallback content).
- **W3C Media Queries Level 5**, `prefers-reduced-motion`.
- **W3C WCAG 2.2**, Success Criteria 2.2.2 Pause, Stop, Hide and 2.3.3 Animation from Interactions.
- **Andrew Somers / Myndex**, *APCA* luminance contrast for text over variable backgrounds.
