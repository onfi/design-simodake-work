# Layout: Multi-Window Desktop Canvas

`@references/04-page-and-asset-production/layouts/multi-window-desktop-canvas(windows=4, overlap_max=0.30, title_bar=28px, offset_step=0.06)`

## Intent & Definition
Desktop-metaphor composition: several closed window frames, each with a title bar, float on one continuous desktop field and may partly cover one another in a fixed depth order. Content lives inside the windows; the desktop itself stays mostly empty and reads as the ground.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `windows` | integer | $2\text{–}6$ | `4` | Number of window frames on the desktop field |
| `overlap_max` | ratio | $0.00\text{–}0.40$ | `0.30` | Largest share of any window's area that may be covered by windows above it |
| `title_bar` | length | $22\text{–}36\text{px}$ | `28px` | Height of the title-bar strip at the top of each window |
| `offset_step` | ratio | $0.03\text{–}0.10$ | `0.06` | Cascade offset between consecutive windows along both axes |

## Formula & Procedural Algorithm
On $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH)$) with window count $n$, cascade step $s$, and normalized title-bar height $b = \text{title\_bar} / H$, apply the 3-stage pipeline:
1. **Stage 1 — Canvas Partition (`@references/00-aesthetics/canvas-partition-hierarchy`)**: Nested closed frames $\Gamma_{\text{nest}}$ under `partition_mode=undivided`: no cut crosses the desktop field, and the windows are closed frames placed on it, ordered by depth $z_1 < \dots < z_n$. Window $i$ of size $(w_i, h_i)$ is cascaded from an anchor $\mathbf{a}$:
   $$R_i = [a_u + (i - 1)s,\ a_u + (i - 1)s + w_i] \times [a_v + (i - 1)s,\ a_v + (i - 1)s + h_i] \subset \Omega$$
   and its visible face is $F_i = R_i \setminus \bigcup_{j > i} R_j$, subject to the occlusion bound
   $$\frac{\mu(R_i \cap \bigcup_{j > i} R_j)}{\mu(R_i)} \le \text{overlap\_max}, \qquad R_i^{\text{bar}} = [x_0, x_1] \times [y_0, y_0 + b] \not\subset \bigcup_{j > i} R_j$$
   so that every title bar stays at least partly visible. On portrait screens ($\alpha < 0.85$) the cascade collapses to a vertical stack with $s$ applied on the $v$ axis only. Windows never cross $v = 1$; each scroll frame ends on open desktop field, which satisfies the Web scroll-overlap ($25\%$) seam continuity with no exiting cut.
2. **Stage 2 — Face Capacity (`@references/00-aesthetics/face-capacity-and-content-packing`)**: `compute_face_capacity(F_i, W, H)` uses the largest unoccluded rectangle of each window below its title bar; the top window ($z_n$) receives `"Paragraph+CTA"`, partly covered windows receive `"Compact-Label+CTA"` or `"Micro-Badge"`.
3. **Stage 3 — $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$ Coupling (`@references/00-aesthetics/geometry-typography-coupling`)**: Window outlines and title-bar strips reside in $\mathcal{G}$, window media clips to $F_i$ in $\mathcal{P}$, and unboxed window titles and body text $T_j \in \mathcal{T}$ use `mode=horizontal` ($0^\circ$) with APCA $|L^c| \ge 75$. Windows that open as real dialogs follow `@references/00-layout-primitives/imposter` for placement above the page.

```text
function layout_window_canvas(windows, W, H, overlap_max, title_bar, offset_step, anchor=(0.08, 0.10)):
  part = slice_canvas_like_cake(W, H, partition_mode="undivided")
  b = title_bar / H
  portrait = (W / H) < 0.85
  rects = []
  for i, win in enumerate(windows):                       // list order = depth order, last on top
    du = 0.0 if portrait else i * offset_step
    R = rect(anchor.u + du, anchor.v + i * offset_step, win.w, win.h)
    rects.append(clamp_to_canvas(R))
  placed = []
  for i, R in enumerate(rects):
    above = union(rects[i + 1 :])
    assert area(intersect(R, above)) / area(R) <= overlap_max
    assert not contains(above, rect(R.x, R.y, R.w, b))    // title bar never fully hidden
    F = subtract(R, above)
    cap = compute_face_capacity(largest_inscribed_rect(F, below_v = R.y + b), W, H)
    T_title = couple_naked_typography(rect(R.x, R.y, R.w, b), windows[i].title, mode="horizontal", d0=0.018, tau_deg=0.0)
    placed.append({ rect: scale(R, W, H), z: i, capacity: cap, T: T_title })
  return { part: part, placed: placed }
```

## Grounded References & Standards
- **W3C CSS 2.1, Appendix E**, *Elaborate description of Stacking Contexts* (painting order of overlapping positioned boxes).
- **W3C WAI-ARIA Authoring Practices Guide**, Dialog (Modal) pattern (focus containment and labelling of window-like surfaces).
- **W3C WCAG 2.2**, Success Criterion 2.4.11 Focus Not Obscured (Minimum).
