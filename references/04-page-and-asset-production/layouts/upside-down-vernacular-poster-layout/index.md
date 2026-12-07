# Layout: Upside-Down Vernacular Poster

`@references/04-page-and-asset-production/layouts/upside-down-vernacular-poster-layout(invert_ratio=0.45, flip_deg=180, upright_footer_h=0.18)`

## Intent & Definition
Subversive street-poster composition that inverts primary display blocks by $180^\circ$ or flips header-footer hierarchy to arrest passerby attention, forcing active cognitive re-orientation while keeping secondary metadata upright for legibility.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `invert_ratio` | ratio | $0.25\text{–}0.65$ | `0.45` | Fraction of canvas height assigned to the inverted display zone |
| `flip_deg` | degrees | $170\text{–}190$ | `180` | Rotation angle applied to the inverted primary typographic block |
| `upright_footer_h` | ratio | $0.12\text{–}0.28$ | `0.18` | Height ratio of the upright metadata anchor band |

## Formula & Procedural Algorithm
On the normalized unit canvas $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH)$), apply the 3-stage pipeline:
1. **Stage 1 — Canvas Partition (`@references/00-aesthetics/canvas-partition-hierarchy`)**: Orthogonal horizontal cuts $\Gamma_{\text{ortho}} = \{v = r_{\text{inv}},\; v = 1 - r_{\text{up}}\}$ slice $\Omega$ boundary-to-boundary into dominant inverted display zone $F_{\text{main}} = R_{\text{inv}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$, default `invert_ratio=0.45`) and $k = 2 \in [2, 5]$ secondary zones $\{R_{\text{mid}}, R_{\text{up}}\}$:
   $$R_{\text{inv}} = [0, 1] \times [0, r_{\text{inv}}], \quad R_{\text{mid}} = [0, 1] \times [r_{\text{inv}}, 1 - r_{\text{up}}], \quad R_{\text{up}} = [0, 1] \times [1 - r_{\text{up}}, 1]$$
   The inverted zone rotates around its centroid $\mathbf{c}_{\text{inv}} = (0.5,\; 0.5\, r_{\text{inv}})$ by $\theta_{\text{flip}} = \text{deg\_to\_rad}(\text{flip\_deg})$: $R'_{\text{inv}} = \mathbf{R}(\theta_{\text{flip}})(R_{\text{inv}} - \mathbf{c}_{\text{inv}}) + \mathbf{c}_{\text{inv}}$. Web scroll-overlap ($25\%$) seam continuity holds: $\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$ via clean horizontal seam cuts at $v = 1 - r_{\text{up}}$.
2. **Stage 2 — Face Capacity (`@references/00-aesthetics/face-capacity-and-content-packing`)**: For $\{R_{\text{inv}}, R_{\text{mid}}, R_{\text{up}}\}$, `compute_face_capacity(F_i, W, H)` computes $R_{\text{in}}(F_i) \subset F_i^{\text{safe}}$ and caps the upright footer $R_{\text{up}}$ at `"Compact-Label+CTA"` for legible metadata.
3. **Stage 3 — $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$ Coupling (`@references/00-aesthetics/geometry-typography-coupling`)**: Horizontal band dividers belong to $\mathcal{G}$, poster imagery clips to $R_{\text{mid}}$ in $\mathcal{P}$, and unboxed typography $T_j \in \mathcal{T}$ ($\operatorname{fill} = \emptyset$, $\operatorname{border} = \emptyset$) uses `mode=inverted` ($\theta = \text{flip\_deg} \approx 180^\circ$) inside $R_{\text{inv}}$ and `mode=horizontal` ($0^\circ$) inside $R_{\text{up}}$ for upright metadata, with APCA $|L^c| \ge 75$.

```text
function layout_upside_down_poster(W, H, invert_ratio, flip_deg, upright_footer_h, prev_exit_cuts=[]):
  part = slice_canvas_like_cake(W, H, cut_generator=ortho_cuts, main_share=clamp(invert_ratio, 0.45, 0.72), k=2, prev_exit_cuts=prev_exit_cuts)
  R_inv = rect(0.0, 0.0, 1.0, invert_ratio)
  R_mid = rect(0.0, invert_ratio, 1.0, 1.0 - invert_ratio - upright_footer_h)
  R_up  = rect(0.0, 1.0 - upright_footer_h, 1.0, upright_footer_h)
  c_inv = (0.5, 0.5 * invert_ratio)
  R_inv_rot = rotate_around(R_inv, c_inv, deg_to_rad(flip_deg))
  caps = { f: compute_face_capacity(f, W, H) for f in [R_inv, R_mid, R_up] }
  T_inv = couple_naked_typography(R_inv_rot, headline_text, mode="inverted", d0=0.018, tau_deg=0.0)
  T_up  = couple_naked_typography(R_up, footer_meta, mode="horizontal", d0=0.018, tau_deg=0.0)
  return { part: part, regions: (scale(R_inv_rot, W, H), scale(R_mid, W, H), scale(R_up, W, H)), capacities: caps, T: [T_inv, T_up] }
```

## Grounded References & Standards
- **Vernacular Street-Poster Inversion**, deliberate orientation-violation cues for visual pattern interruption.
- **2D Affine Rotation Around Local Centroid**, preserving bounding-frame alignment under $180^\circ$ inversion.
