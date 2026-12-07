# Layout: Comic Panel Asymmetric Gutter

`@references/04-page-and-asset-production/layouts/comic-panel-asymmetric-gutter(tiers=3, gutter=14px, border_weight=3px, slant_deg=0)`

## Intent & Definition
Sequential-art page structure: the plane is cut into horizontal tiers, and each tier into panels of unequal width, all held apart by a uniform gutter of ground and outlined by a heavy ink border. Panel width sets narrative emphasis and reading pace; one enlarged panel anchors the page.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `tiers` | integer | $2\text{–}4$ | `3` | Number of horizontal tiers per frame |
| `gutter` | length | $8\text{–}24\text{px}$ | `14px` | Uniform gap of ground between neighbouring panels |
| `border_weight` | length | $2\text{–}5\text{px}$ | `3px` | Ink border stroke around every panel |
| `slant_deg` | angle | $-12^\circ\text{–}12^\circ$ | `0` | Tilt of the in-tier dividing cuts away from vertical ($0$ keeps all panels rectangular) |

## Formula & Procedural Algorithm
On $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH)$) with tier count $T$, normalized gutters $g_u = g / W$ and $g_v = g / H$, and slant $\sigma = \text{slant\_deg}$, apply the 3-stage pipeline:
1. **Stage 1 — Canvas Partition (`@references/00-aesthetics/canvas-partition-hierarchy`)**: Orthogonal tier cuts $v = v_t$ slice $\Omega$ boundary-to-boundary; inside tier $t$ of height $h_t$, dividing cuts run from the tier's top edge to its bottom edge (`T-stop` on the tier cuts), vertical when $\sigma = 0$ and oblique chords (`cut_family=diag`) otherwise. With panel weights $w_{t,1}, \dots, w_{t,n_t}$ ($\sum_j w_{t,j} = 1$), panel $j$ of tier $t$ is the quadrilateral
   $$P_{t,j} = \operatorname{conv}\{(x_{t,j-1} + \delta, v_{t-1}),\ (x_{t,j} + \delta - g_u, v_{t-1}),\ (x_{t,j} - \delta - g_u, v_t - g_v),\ (x_{t,j-1} - \delta, v_t - g_v)\}$$
   $$x_{t,j} = \sum_{i \le j} w_{t,i}, \qquad \delta = \tfrac{1}{2}\, h_t \tan\sigma \cdot \tfrac{H}{W}$$
   with the outermost vertices clamped to $\partial\Omega$. The largest panel is $F_{\text{main}}$; a page holding $2\text{–}5$ supporting panels uses the default `partition_mode=dominant` ($\mu(F_{\text{main}}) \in [0.45, 0.72]$ by letting it span a full tier or two tiers), and a page with more panels uses `partition_mode=modular`. Web scroll-overlap ($25\%$) seam continuity holds by ending every frame on a full-width tier cut $v = v_s$.
2. **Stage 2 — Face Capacity (`@references/00-aesthetics/face-capacity-and-content-packing`)**: `compute_face_capacity(P_{t,j}, W, H)` derives the inscribed rectangle of each panel (smaller than the panel when $\sigma \neq 0$) and assigns caption tiers: `"Paragraph+CTA"` for $F_{\text{main}}$, `"Compact-Label+CTA"` or `"Micro-Badge"` for narrow panels.
3. **Stage 3 — $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$ Coupling (`@references/00-aesthetics/geometry-typography-coupling`)**: Panel borders reside in $\mathcal{G}$, artwork clips to $P_{t,j}$ in $\mathcal{P}$, and caption tags $T_j \in \mathcal{T}$ sit at a panel corner with `mode=horizontal` ($0^\circ$) and APCA $|L^c| \ge 75$; a caption may carry its own flat field, which is drawn as a small nested face rather than as a box around the text run.

```text
function layout_comic_panels(panels_by_tier, W, H, g, border_weight, slant_deg=0, prev_exit_cuts=[]):
  n_panels = count(panels_by_tier)
  mode = "dominant" if n_panels <= 6 else "modular"
  part = slice_canvas_like_cake(W, H, cut_generator=ortho_cuts, main_share=0.50, k=min(n_panels - 1, 5) if mode == "dominant" else n_panels - 1, prev_exit_cuts=prev_exit_cuts, partition_mode=mode)
  g_u, g_v = g / W, g / H
  v0 = 0.0
  placed = []
  for tier in panels_by_tier:
    v1 = v0 + tier.height
    delta = 0.5 * tier.height * tan(slant_deg) * H / W
    x0 = 0.0
    for panel in tier.panels:                             // weights sum to 1; unequal by design
      x1 = x0 + panel.weight
      P = polygon((x0 + delta, v0), (x1 + delta - g_u, v0), (x1 - delta - g_u, v1 - g_v), (x0 - delta, v1 - g_v))
      P = clamp_to_canvas(P)
      cap = compute_face_capacity(P, W, H)
      T_cap = couple_naked_typography(P, panel.caption, mode="horizontal", d0=0.018, tau_deg=0.0)
      placed.append({ polygon: scale(P, W, H), border: border_weight, capacity: cap, T: T_cap })
      x0 = x1
    v0 = v1
  return { part: part, placed: placed }
```

## Grounded References & Standards
- **Scott McCloud (1993)**, *Understanding Comics* (panel-to-panel transitions and the gutter as the interval the reader closes).
- **Will Eisner (1985)**, *Comics and Sequential Art* (panel size and shape as control of reading pace).
- **W3C CSS Grid Layout Module Level 1**, explicit track sizing and grid gaps for tier and panel tracks.
