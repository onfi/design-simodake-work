# Layout: Sleeve Square Obi Band

`@references/04-page-and-asset-production/layouts/sleeve-square-obi-band-layout(obi_ratio=0.22, obi_axis=vertical, bleed_px=12px)`

## Intent & Definition
Square $1:1$ packaging or editorial frame overlaid with a high-contrast vertical or horizontal wraparound belly band (obi) that carries bilingual metadata, catalog codes, and focal endorsements without obscuring the primary square artwork.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `obi_ratio` | ratio | $0.16\text{–}0.32$ | `0.22` | Width (or height) of the wraparound obi band relative to the square side |
| `obi_axis` | enum | `vertical \| horizontal` | `vertical` | Orientation of the obi band across the square sleeve |
| `bleed_px` | length | $8\text{–}24\text{px}$ | `12px` | Internal safe-area inset for catalog codes and spine typography |

## Formula & Procedural Algorithm
On the $1:1$ square unit canvas $\Omega = [0, 1]^2$ (mapped to physical side $S = \min(W, H)$ via $(X, Y) = (uS, vS)$) with obi ratio $r = \text{obi\_ratio}$ and normalized bleed $b = \text{bleed\_px} / S$, apply the 3-stage pipeline:
1. **Stage 1 — Canvas Partition (`@references/00-aesthetics/canvas-partition-hierarchy`)**: Strip cuts $\Gamma_{\text{strip}}$ slice $\Omega$ boundary-to-boundary via a single primary cut at $u = r$ (vertical obi) or $v = 1 - r$ (horizontal obi) plus $k - 1$ perpendicular sub-cuts inside the narrow obi band ($k \in [2, 5]$ compartments), yielding dominant artwork face $F_{\text{main}} = R_{\text{artwork}}$ ($\mu(F_{\text{main}}) = 1 - r$, clamped to $[0.45, 0.72]$ when multi-zone sleeve balancing is active) and obi sub-faces $\{F_1, \dots, F_k\}$:
   - Vertical axis: $R_{\text{obi}} = [0, r] \times [0, 1]$, $R_{\text{artwork}} = [r, 1] \times [0, 1]$
   - Horizontal axis: $R_{\text{obi}} = [0, 1] \times [1 - r, 1]$, $R_{\text{artwork}} = [0, 1] \times [0, 1 - r]$
   Web scroll-overlap ($25\%$) seam continuity holds: $\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$ along the vertical obi seam $u = r$.
2. **Stage 2 — Face Capacity (`@references/00-aesthetics/face-capacity-and-content-packing`)**: `compute_face_capacity(F_i, S, S, inset_px=bleed_px)` computes $R_{\text{in}}(F_i) \subset \operatorname{inset}(F_i, b)$ for $F_{\text{main}}$ and each obi compartment, capping narrow obi cells at `"Compact-Label+CTA"` or `"Micro-Badge"`.
3. **Stage 3 — $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$ Coupling (`@references/00-aesthetics/geometry-typography-coupling`)**: The obi fold line and compartment hairlines reside in $\mathcal{G}$, square cover art clips to $R_{\text{artwork}}$ in $\mathcal{P}$, and unboxed obi typography $T_j \in \mathcal{T}$ ($\operatorname{fill} = \emptyset$, $\operatorname{border} = \emptyset$) uses `mode=vertical` inside narrow vertical obi strips or `mode=horizontal` ($0^\circ$) for horizontal bands and catalog codes, with APCA $|L^c| \ge 75$.

```text
function layout_sleeve_obi(W, H, obi_ratio, obi_axis, bleed_px, k=3, prev_exit_cuts=[]):
  S = min(W, H)
  b = bleed_px / S
  part = slice_canvas_like_cake(S, S, cut_generator=strip_cuts, main_share=clamp(1.0 - obi_ratio, 0.45, 0.72), k=k, prev_exit_cuts=prev_exit_cuts)
  if obi_axis == "vertical":
    R_obi, R_art = rect(0.0, 0.0, obi_ratio, 1.0), rect(obi_ratio, 0.0, 1.0 - obi_ratio, 1.0)
    t_mode = "vertical"
  else:
    R_obi, R_art = rect(0.0, 1.0 - obi_ratio, 1.0, obi_ratio), rect(0.0, 0.0, 1.0, 1.0 - obi_ratio)
    t_mode = "horizontal"
  R_obi_safe = inset(R_obi, b)
  caps = { f: compute_face_capacity(f, S, S, inset_px=bleed_px) for f in [R_obi_safe, R_art] }
  T_obi = couple_naked_typography(R_obi_safe, obi_copy, mode=t_mode, d0=0.018, tau_deg=0.0)
  return { part: part, obi: scale(R_obi_safe, S, S), art: scale(R_art, S, S), capacities: caps, T: T_obi }
```

## Grounded References & Standards
- **1:1 Square Packaging & Belly-Band Architecture**, modular separation of primary cover art and structured catalog metadata.
- **W3C CSS Writing Modes Level 3**, vertical-rl and horizontal-tb typographic alignment inside narrow obi strips.
