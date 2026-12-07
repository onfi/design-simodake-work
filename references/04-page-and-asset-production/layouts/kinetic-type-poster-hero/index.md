# Layout: Kinetic Type Poster Hero

`@references/04-page-and-asset-production/layouts/kinetic-type-poster-hero(scale_vw=11.5, tracking=-0.04em, line_height=0.88)`

## Intent & Definition
Typographic-first hero treating oversized display letterforms as structural architecture, using tight tracking, compressed leading, and scroll- or pointer-linked motion.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_vw` | viewport width % | $8.0\text{–}16.0$ | `11.5` | Fluid display font size relative to viewport width |
| `tracking` | em | $-0.06\text{–}-0.01$ | `-0.04em` | Optical letter-spacing compression for display scale |
| `line_height` | unitless | $0.82\text{–}1.00$ | `0.88` | Tight vertical leading for poster-like density |

## Formula & Procedural Algorithm
On the normalized unit canvas $\Omega = [0, 1]^2$ (mapped to physical dimensions via $(X, Y) = (uW, vH_{\text{vp}})$), apply the 3-stage pipeline:
1. **Stage 1 — Canvas Partition (`@references/00-aesthetics/canvas-partition-hierarchy`)**: Orthogonal cuts $\Gamma_{\text{ortho}} = \{v = v_1, v = v_2, u = u_1\}$ slice $\Omega$ boundary-to-boundary into dominant kinetic stage $F_{\text{main}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$) and $k \in [2, 5]$ peripheral faces $\{F_1, \dots, F_k\}$ (top index band, lateral counter, bottom CTA strip). Under normalized scroll progress $s = \text{clamp}(y_{\text{scroll}} / H_{\text{vp}}, 0, 1)$, the display frame translates horizontally by $\mathbf{t}(s) = (k_x s, 0)$ with $\theta = 0^\circ$:
   $$R'_{\text{type}}(s) = F_{\text{main}} + \mathbf{t}(s), \quad S_{\text{font}} = \text{clamp}\!\left(S_{\min},\; \frac{\text{scale\_vw}}{100} \cdot W,\; S_{\max}\right), \quad \Delta v = \text{line\_height} \cdot \frac{S_{\text{font}}}{H_{\text{vp}}}$$
   Web scroll-overlap ($25\%$) seam continuity holds: $\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$ with matching tangents $\mathbf{t}_n(u_{\text{exit}}, 1) = \mathbf{t}_{n+1}(u_{\text{exit}}, 0)$.
2. **Stage 2 — Face Capacity (`@references/00-aesthetics/face-capacity-and-content-packing`)**: For each $F_i \in \{F_{\text{main}}, F_1, \dots, F_k\}$, `compute_face_capacity(F_i, W, H_vp)` derives $R_{\text{in}}(F_i) \subset F_i^{\text{safe}}$ and assigns role tiers (`"Paragraph+CTA"`, `"Compact-Label+CTA"`, `"Micro-Badge"`, or `"Edge-Parallel-or-Icon-Only"`).
3. **Stage 3 — $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$ Coupling (`@references/00-aesthetics/geometry-typography-coupling`)**: Structural cut rules reside in $\mathcal{G}$, optional background media is clipped inside $F_{\text{main}}$ in $\mathcal{P}$, and all display/UI typography $T_j \in \mathcal{T}$ is unboxed ($\operatorname{fill} = \emptyset$, $\operatorname{border} = \emptyset$) with default `mode=horizontal` ($0^\circ$), tracking $\text{tracking}$, and APCA $|L^c| \ge 75$.

```text
function compute_kinetic_type(W, H_vp, scroll_y, scale_vw, tracking, lh, k_x=0.08, k=3, prev_exit_cuts=[]):
  part = slice_canvas_like_cake(W, H_vp, cut_generator=ortho_cuts, main_share=0.62, k=k, prev_exit_cuts=prev_exit_cuts)
  caps = { f: compute_face_capacity(f, W, H_vp) for f in [part.F_main] + part.F_subs }
  font_px = clamp(48, (scale_vw / 100.0) * W, 220)
  s = clamp(scroll_y / H_vp, 0.0, 1.0)
  R_prime = translate(part.F_main, dx=k_x * s, dy=0)
  T_disp = couple_naked_typography(R_prime, text_run, mode="horizontal", d0=0.018, tau_deg=0.0)
  return { part: part, capacities: caps, display_rect: scale(R_prime, W, H_vp), size: font_px, tracking: tracking, leading: lh, T: T_disp }
```

## Grounded References & Standards
- **Ellen Lupton (2010)**, *Thinking with Type* (Expressive & Poster Typography).
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
