# Layout: Diagonal Poster Agitation

`@references/04-page-and-asset-production/layouts/diagonal-poster-agitation-layout(split_top=0.70, split_bot=0.32, wedge_tip_x=0.69, wedge_tip_y=0.54)`

## Intent & Definition
Deterministic 5-step constructive algorithm partitioning $\Omega = [0, 1]^2$ into opposing light/dark fields, a focal disc, a piercing triangular wedge, a monochrome photomontage cutout, and unboxed typography bound by slot-specific edge normals and collision-free $0^\circ$ functional pockets.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `split_top` | normalized $u$ | $0.58\text{–}0.80$ | `0.70` | Top $x$-intercept of the diagonal light/dark field divider |
| `split_bot` | normalized $u$ | $0.22\text{–}0.45$ | `0.32` | Bottom $x$-intercept of the diagonal light/dark field divider |
| `wedge_tip_x` | normalized $u$ | $0.60\text{–}0.78$ | `0.69` | $x$-coordinate of the piercing wedge apex inside the focal disc |
| `wedge_tip_y` | normalized $v$ | $0.45\text{–}0.62$ | `0.54` | $y$-coordinate of the piercing wedge apex inside the focal disc |

## Formula & Procedural Algorithm
On $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$:
1. **Field Partition**: Line $L_{\text{split}}$ from $(u_{\text{top}}, 0)$ to $(u_{\text{bot}}, 1)$ partitions $\Omega = R_{\text{light}} \sqcup R_{\text{dark}}$.
2. **Disc & Piercing Wedge**: Disc $C_1(\mathbf{c}, R)$ in $R_{\text{dark}}$ with $\mathbf{c} = (0.71, 0.54)$, $R = 0.25$; wedge $P_{\text{w}} = \operatorname{conv}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_{\text{tip}}\}$ with $\mathbf{v}_1=(0.26, 0.18)$, $\mathbf{v}_2=(0.13, 0.45)$, $\mathbf{v}_{\text{tip}}=(x_{\text{tip}}, y_{\text{tip}}) \in C_1$.
3. **Photomontage Slot**: Monochrome subject $\mathcal{P}_1$ clipped to a secondary polygon bridging $L_{\text{split}}$ or framed inside $C_1$.
4. **Slot-Bound Unboxed Typography ($\operatorname{fill}=\emptyset, \operatorname{border}=\emptyset$)**:
   - $T_1$ along upper edge $\mathbf{v}_1 \mathbf{v}_{\text{tip}}$ at normal offset $d_0 = +0.04$, $\theta_1 = \operatorname{atan2}(y_{\text{tip}}-y_1, x_{\text{tip}}-x_1)$.
   - $T_2$ along lower edge $\mathbf{v}_2 \mathbf{v}_{\text{tip}}$ at normal offset $d_0 = -0.04$, $\theta_2 = \operatorname{atan2}(y_{\text{tip}}-y_2, x_{\text{tip}}-x_2)$.
   - $T_3$ inside $C_1$ at $\mathbf{c} + (0, 0.45R)$ with counter-angle $\theta_3 = -10^\circ$.
   - $T_{\text{ui}}$ (body + interactive controls) at $\theta = 0^\circ$ inside the largest axis-aligned empty rectangle in $R_{\text{light}}$ ($v > 0.65$) or $R_{\text{dark}}$ ($u > 0.72, v > 0.72$), with clearance $\ge 0.03$.

```text
function build_constructivist_layout(W, H, u_top=0.70, u_bot=0.32, tip=(0.69, 0.54)):
  R_light, R_dark = partition_canvas_by_line((u_top, 0), (u_bot, 1))
  C1 = circle(center=(0.71, 0.54), radius=0.25, fill="paper")
  v1, v2 = (0.26, 0.18), (0.13, 0.45)
  P_wedge = polygon([v1, v2, tip], fill="signal_red")
  P_photo = clip_monochrome_photo(region=intersect(R_dark, wedge_or_disc), contrast="high")

  T1 = place_naked_text(edge=(v1, tip), d0=+0.04, angle=atan2(tip.y-v1.y, tip.x-v1.x))
  T2 = place_naked_text(edge=(v2, tip), d0=-0.04, angle=atan2(tip.y-v2.y, tip.x-v2.x))
  T3 = place_naked_text(pos=(0.71, 0.54 + 0.11), angle=-10deg, color="signal_red")
  T_ui = place_horizontal_block(pocket=max_empty_rect(R_light, min_v=0.68), angle=0deg, clearance=0.03)
  assert all(apca_Lc(t) >= 75 and no_cross_polarity_overlap(t) for t in [T1, T2, T3, T_ui])
  return scale_all_to_canvas(W, H)
```

## Grounded References & Standards
- **Dynamic Symmetry & Oblique Grid Geometry**, acute-angle visual tension and directional scan-path vectors.
- **WCAG 2.2 (SC 1.4.3 / 1.4.11)**, minimum contrast thresholds for overlapping rotated typographic beams and graphic wedges.
