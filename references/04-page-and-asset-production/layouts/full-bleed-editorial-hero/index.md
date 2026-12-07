# Layout: Full-Bleed Editorial Hero

`@references/04-page-and-asset-production/layouts/full-bleed-editorial-hero(viewport_h=100vh, scrim_opacity=0.45, headline_max_ch=28)`

## Intent & Definition
Edge-to-edge photographic or atmospheric canvas occupying the full initial viewport, anchoring display typography and primary navigation over a controlled luminance scrim without hard container borders.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `viewport_h` | viewport % | $85\text{–}100$ | `100vh` | Initial vertical span of the hero canvas |
| `scrim_opacity` | alpha $[0,1]$ | $0.25\text{–}0.65$ | `0.45` | Gradient overlay opacity ensuring APCA text contrast |
| `headline_max_ch` | characters | $16\text{–}36$ | `28` | Maximum line length for display headline |

## Formula & Procedural Algorithm
1. **Stage 1 — Cake-Cut Canvas Partition** (`@references/00-aesthetics/canvas-partition-hierarchy`): On $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$ and $w_h = \min(0.72,\, 28\,\text{em}/W)$, orthogonal boundary-to-boundary cuts $\Gamma_{\text{ortho}} = \{v = 0.12,\, v = 0.62,\, u = 0.06 + w_h\}$ slice $\Omega$ into the dominant atmospheric media face $F_{\text{main}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$ above/behind the horizon) and $k \in [2, 5]$ subordinate faces ($F_1 = R_{\text{headline}} = [0.06, 0.06 + w_h] \times [0.62, 0.92]$ over gradient scrim $R_{\text{scrim}} = [0, 1] \times [0.40, 1]$, $F_2$ top navigation strip, $F_3$ right negative-space flank). Across consecutive scroll frames $\Omega_n, \Omega_{n+1}$, the $25\%$ overlap preserves vertical seam continuity:
   $$\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$$
2. **Stage 2 — Face Capacity & Content Packing** (`@references/00-aesthetics/face-capacity-and-content-packing`): `compute_face_capacity(F_i)` assigns `Paragraph+CTA` to $F_1$ (display headline bounded by `headline_max_ch` + CTA), `Compact-Label+CTA` to $F_2$ (top navigation), and atmospheric visual field to $F_{\text{main}}$.
3. **Stage 3 — Geometry–Typography–Media Coupling** (`@references/00-aesthetics/geometry-typography-coupling`): Decouple $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$: $\mathcal{G}$ remains minimal (no hard container borders); $\mathcal{P}$ renders the full-bleed media across $\Omega$ with scrim $L_{\text{eff}} = (1 - \alpha_{\text{scrim}}) L_{\text{media}} + \alpha_{\text{scrim}} L_{\text{scrim}}$; $\mathcal{T}$ places unboxed display typography (`fill=none, border=none`, `mode=horizontal`, $0^\circ$) satisfying APCA $|L^c(L_{\text{text}}, L_{\text{eff}})| \ge 75$.

```text
function compose_full_bleed_hero(W, H, em_px, media_luma, scrim_alpha, prev_exit_cuts = []):
  # Stage 1: Orthogonal Cake-Cut Partition
  wh = min(0.72, (28 * em_px) / W)
  cuts = ortho_cuts(Omega=[0,1]^2, h_cuts=[0.12, 0.62], v_cuts=[0.06 + wh], entry_cuts=prev_exit_cuts)
  faces = planar_subdivision(Omega, cuts)
  F_main = argmax(faces, key=area)   // mu(F_main) in [0.45, 0.72]

  # Stage 2: Face Capacity & Role Assignment
  capacities = { f.id: compute_face_capacity(f, W, H) for f in faces }

  # Stage 3: G perpendicular P perpendicular T
  G_guides = cuts
  P_bleed = apply_scrim(clip_media(Omega), rect=[0, 1, 0.40, 1], alpha=scrim_alpha, media_luma=media_luma)
  T_hero = couple_naked_typography([F_1, F_2], mode="horizontal", fill=none, border=none, min_apca_Lc=75)
  exit_cuts = extract_bottom_boundary_intersections(cuts, v=1.0)
  return { faces, capacities, G_guides, P_bleed, T_hero, exit_cuts }
```

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
- **W3C WCAG 3.0 / APCA**, Accessible Perceptual Contrast Algorithm ($|L^c| \ge 75$).
