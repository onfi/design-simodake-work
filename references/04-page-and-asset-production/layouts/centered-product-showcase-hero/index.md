# Layout: Centered Product Showcase Hero

`@references/04-page-and-asset-production/layouts/centered-product-showcase-hero(headline_max_w=680px, stage_aspect=16/10, elevate_y=48px)`

## Intent & Definition
Symmetrical single-axis hero stacking a concise value proposition, dual action triggers, and a framed product artifact or interactive stage centered along the vertical meridian.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `headline_max_w` | length | $520\text{–}760\text{px}$ | `680px` | Maximum width of centered headline block |
| `stage_aspect` | ratio | $4/3\text{–}16/9$ | `16/10` | Aspect ratio of the showcase stage frame |
| `elevate_y` | length | $24\text{–}64\text{px}$ | `48px` | Vertical breathing space between CTA and stage |

## Formula & Procedural Algorithm
1. **Stage 1 — Cake-Cut Canvas Partition** (`@references/00-aesthetics/canvas-partition-hierarchy`): On $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$, orthogonal boundary-to-boundary cuts $\Gamma_{\text{ortho}} = \{v = y_{\text{cta}} + \text{elevate\_y}/H,\, u = \frac{1 - w_s}{2},\, u = \frac{1 + w_s}{2}\}$ centered around meridian $u = \tfrac{1}{2}$ slice $\Omega$ into the dominant product showcase stage $F_{\text{main}} = R_{\text{stage}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$, $h_s = \frac{w_s W}{\text{stage\_aspect}\cdot H}$) and $k \in [2, 5]$ subordinate faces ($F_1$ centered headline/CTA band $R_{\text{head}}$ with $w_h = \min(0.9, W_{\max}/W)$, and symmetric breathing-space flanks $F_2, F_3$). Across consecutive scroll frames $\Omega_n, \Omega_{n+1}$, the $25\%$ vertical overlap preserves seam continuity:
   $$\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$$
2. **Stage 2 — Face Capacity & Content Packing** (`@references/00-aesthetics/face-capacity-and-content-packing`): `compute_face_capacity(F_i)` assigns `Paragraph+CTA` to $F_1$ (value proposition + dual action triggers), interactive/artifact stage capacity to $F_{\text{main}}$, and `Micro-Badge` or intentional whitespace to $F_2, F_3$.
3. **Stage 3 — Geometry–Typography–Media Coupling** (`@references/00-aesthetics/geometry-typography-coupling`): Decouple $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$: $\mathcal{G}$ holds the stage frame and subtle axial hairlines; $\mathcal{P}$ renders the clipped product artifact at `stage_aspect` inside $F_{\text{main}}$; $\mathcal{T}$ places unboxed centered headline and CTA copy (`fill=none, border=none`, `mode=horizontal`, $0^\circ$) inside $F_1$.

```text
function compose_centered_hero(W, H, headline_max_w, stage_w, aspect, elevate_y, y_cta, prev_exit_cuts = []):
  # Stage 1: Symmetric Orthogonal Cake-Cut Partition
  wh = min(0.9, headline_max_w / W)
  ws = stage_w / W
  hs = (ws * W) / (aspect * H)
  ys = y_cta / H + elevate_y / H
  cuts = ortho_cuts(Omega=[0,1]^2, h_cuts=[ys], v_cuts=[(1 - ws)/2, (1 + ws)/2], entry_cuts=prev_exit_cuts)
  faces = planar_subdivision(Omega, cuts)
  F_main = argmax(faces, key=area)   // mu(F_main) in [0.45, 0.72]

  # Stage 2: Face Capacity & Role Assignment
  capacities = { f.id: compute_face_capacity(f, W, H) for f in faces }

  # Stage 3: G perpendicular P perpendicular T
  G_frames = cuts
  P_stage = clip_media(F_main, aspect=aspect)
  T_head = couple_naked_typography(F_1, mode="horizontal", fill=none, border=none)
  exit_cuts = extract_bottom_boundary_intersections(cuts, v=1.0)
  return { faces, capacities, G_frames, P_stage, T_head, exit_cuts }
```

## Grounded References & Standards
- **Rudolf Arnheim (1974)**, *Art and Visual Perception* (Axial Symmetry & Balance).
- **W3C Box Alignment Module Level 3**, Centering & Axis Distribution.
