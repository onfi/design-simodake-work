# Layout: Ecommerce PDP Split Gallery

`@references/04-page-and-asset-production/layouts/ecommerce-pdp-split-gallery(gallery_ratio=0.58, thumb_size=72px, buybox_max_w=440px)`

## Intent & Definition
Product detail page pairing a multi-angle visual gallery on the left with a sticky purchase-decision buy-box (title, price, variant selectors, primary CTA) on the right.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `gallery_ratio` | proportion | $0.50\text{–}0.65$ | `0.58` | Width fraction allocated to product media |
| `thumb_size` | length | $56\text{–}88\text{px}$ | `72px` | Square dimension of gallery thumbnail selectors |
| `buybox_max_w` | length | $380\text{–}520\text{px}$ | `440px` | Maximum width of the sticky purchase column |

## Formula & Procedural Algorithm
1. **Stage 1 — Cake-Cut Canvas Partition** (`@references/00-aesthetics/canvas-partition-hierarchy`): On $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$ and $\tilde{g} = g / W$, let $w_{\text{gal}} = r(1 - \tilde{g})$ and $w_{\text{buy}} = \min\bigl(W_{\max}/W,\, (1 - r)(1 - \tilde{g})\bigr)$. Orthogonal boundary-to-boundary cuts $\Gamma_{\text{ortho}} = \{u = w_{\text{gal}},\, u = w_{\text{gal}} + \tilde{g},\, v = h_{\text{thumb}},\, v = y_b + h_b\}$ slice $\Omega$ into the dominant product gallery face $F_{\text{main}} = R_{\text{gal}}$ ($\mu(F_{\text{main}}) \in [0.45, 0.72]$) and $k \in [2, 5]$ subordinate faces ($F_1 = R_{\text{buy}}$ sticky buy-box at $y_b = \operatorname{clamp}(y_{\text{scroll}}/H, 0, 1 - h_b)$, $F_2$ thumbnail selector strip at `thumb_size`, $F_3$ specification/trust band). Across consecutive scroll frames $\Omega_n, \Omega_{n+1}$, the $25\%$ vertical overlap preserves split-seam continuity:
   $$\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}$$
2. **Stage 2 — Face Capacity & Content Packing** (`@references/00-aesthetics/face-capacity-and-content-packing`): `compute_face_capacity(F_i)` assigns `Paragraph+CTA` to $F_1$ (product title, price, variant selectors, primary CTA), multi-angle media stage to $F_{\text{main}}$, and `Compact-Label+CTA` / `Micro-Badge` to $F_2, F_3$.
3. **Stage 3 — Geometry–Typography–Media Coupling** (`@references/00-aesthetics/geometry-typography-coupling`): Decouple $\mathcal{G} \perp \mathcal{P} \perp \mathcal{T}$: $\mathcal{G}$ holds the vertical split rule, thumbnail frame borders, and buy-box dividers; $\mathcal{P}$ renders clipped product photography inside $F_{\text{main}}$ and $F_2$; $\mathcal{T}$ places unboxed product metadata and CTA labels (`fill=none, border=none`, `mode=horizontal`, $0^\circ$) inside $F_1$.

```text
function layout_pdp_split(W, H, g, r, buybox_max_w, buybox_h, scroll_y, prev_exit_cuts = []):
  # Stage 1: Orthogonal Cake-Cut Partition
  g_norm = g / W
  w_gal = r * (1 - g_norm)
  w_buy = min(buybox_max_w / W, (1 - r) * (1 - g_norm))
  hb = buybox_h / H
  yb = clamp(scroll_y / H, 0, max(0, 1 - hb))
  cuts = ortho_cuts(Omega=[0,1]^2, v_cuts=[w_gal, w_gal + g_norm], h_cuts=[0.85], entry_cuts=prev_exit_cuts)
  faces = planar_subdivision(Omega, cuts)
  F_main = argmax(faces, key=area)   // mu(F_main) in [0.45, 0.72]
  R_buy = omega_rect(w_gal + g_norm, w_gal + g_norm + w_buy, yb, yb + hb)

  # Stage 2: Face Capacity & Role Assignment
  capacities = { f.id: compute_face_capacity(f, W, H) for f in faces }

  # Stage 3: G perpendicular P perpendicular T
  G_frames = cuts
  P_gallery = clip_media_to_faces([F_main], role="product_gallery")
  T_buybox = couple_naked_typography([R_buy], mode="horizontal", fill=none, border=none)
  exit_cuts = extract_bottom_boundary_intersections(cuts, v=1.0)
  return { faces, capacities, R_buy, G_frames, P_gallery, T_buybox, exit_cuts }
```

## Grounded References & Standards
- **Baymard Institute**, *Product Page UX Benchmark* (Above-the-Fold Buy-Box).
- **W3C CSS Positioned Layout Level 3**, Sticky Buy-Box Containment.
