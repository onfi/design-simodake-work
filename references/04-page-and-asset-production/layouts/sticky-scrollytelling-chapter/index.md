# Layout: Sticky Scrollytelling Chapter

`@references/04-page-and-asset-production/layouts/sticky-scrollytelling-chapter(chapter_count=4, media_col=0.58, step_vh=85)`

## Intent & Definition
Narrative progression layout where a pinned visual stage updates statefully as discrete text chapters scroll past threshold triggers in an adjacent column.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `chapter_count` | integer | $3\text{–}8$ | `4` | Number of sequential narrative steps |
| `media_col` | proportion | $0.50\text{–}0.65$ | `0.58` | Width fraction of the sticky visual stage |
| `step_vh` | viewport % | $60\text{–}110$ | `85` | Vertical scroll distance per narrative chapter |

## Formula & Procedural Algorithm
On the normalized viewport canvas $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH_{\text{vp}})$) with media-column proportion $r_{\text{media}} = \text{media\_col}$, apply the 3-stage pipeline:
1. **Stage 1 — Canvas Partition (`@references/00-aesthetics/canvas-partition-hierarchy`)**: Orthogonal cuts $\Gamma_{\text{ortho}}$ ($u = 1 - r_{\text{media}}$ plus horizontal chapter-step cuts in the narrative rail) slice $\Omega$ boundary-to-boundary into dominant pinned stage $F_{\text{main}} = R_{\text{stage}}$ ($\mu(F_{\text{main}}) = r_{\text{media}} \in [0.45, 0.72]$, default `0.58`) and $k \in [2, 5]$ visible chapter faces in $R_{\text{narrative}}$:
   $$R_{\text{narrative}} = [0,\; 1 - r_{\text{media}}] \times [0, 1], \quad F_{\text{main}} = [1 - r_{\text{media}},\; 1] \times [0, 1]$$
   Across $N$ chapters with step height $\Delta y_{\text{step}} = \frac{\text{step\_vh}}{100} H_{\text{vp}}$, $i_{\text{active}} = \text{clamp}\!\left(\left\lfloor \frac{y_{\text{scroll}} - y_{\text{start}}}{\Delta y_{\text{step}}} \right\rfloor,\; 0,\; N - 1\right)$. Web scroll-overlap ($25\%$) seam continuity holds: $\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$ along $u = 1 - r_{\text{media}}$.
2. **Stage 2 — Face Capacity (`@references/00-aesthetics/face-capacity-and-content-packing`)**: For $F_{\text{main}}$ and each chapter step face $F_i$, `compute_face_capacity(F_i, W, H_vp)` bounds step copy to `"Paragraph+CTA"` or `"Compact-Label+CTA"` within $R_{\text{in}}(F_i) \subset F_i^{\text{safe}}$.
3. **Stage 3 — $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$ Coupling (`@references/00-aesthetics/geometry-typography-coupling`)**: Step rules and progress indicators belong to $\mathcal{G}$, stateful visual plates clip to $F_{\text{main}}$ in $\mathcal{P}$, and unboxed chapter typography $T_j \in \mathcal{T}$ ($\operatorname{fill} = \emptyset$, $\operatorname{border} = \emptyset$) uses `mode=horizontal` ($0^\circ$) with APCA $|L^c| \ge 75$.

```text
function evaluate_scrollytelling(W, H_vp, scroll_y, y_start, step_vh, N, media_col=0.58, prev_exit_cuts=[]):
  part = slice_canvas_like_cake(W, H_vp, cut_generator=ortho_cuts, main_share=clamp(media_col, 0.45, 0.72), k=clamp(N, 2, 5), prev_exit_cuts=prev_exit_cuts)
  R_narrative = rect(0.0, 0.0, 1.0 - media_col, 1.0)
  R_stage     = rect(1.0 - media_col, 0.0, media_col, 1.0)
  step_px = (step_vh / 100.0) * H_vp
  idx = clamp(floor((scroll_y - y_start) / step_px), 0, N - 1)
  progress = clamp(((scroll_y - y_start) % step_px) / step_px, 0.0, 1.0)
  caps = { f: compute_face_capacity(f, W, H_vp) for f in [R_narrative, R_stage] }
  T_step = couple_naked_typography(R_narrative, chapter_copy[idx], mode="horizontal", d0=0.018, tau_deg=0.0)
  return { part: part, narrative: scale(R_narrative, W, H_vp), stage: scale(R_stage, W, H_vp), idx: idx, progress: progress, capacities: caps, T: T_step }
```

## Grounded References & Standards
- **Edward Tufte (1990)**, *Envisioning Information* (Narrative & Small Multiples).
- **W3C Intersection Observer API**, Threshold-Based Viewport Triggers.
