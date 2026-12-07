# Aesthetics: Geometry–Typography Spatial Coupling

`@references/00-aesthetics/geometry-typography-coupling(mode=parallel, tau_deg=0.0, d0_norm=0.018)`

## Intent & Definition
Establishes a strict separation between the **Geometric Layer** $\mathcal{G} = \{G_i\}$ (all borders, rules, bars, circles, triangles, and polygonal ridges), the **Photomontage / Media Layer** $\mathcal{P} = \{P_k\}$ (monochrome/duotone cutouts or geometrically clipped photography), and the **Unboxed Typographic Layer** $\mathcal{T} = \{T_j\}$ (naked glyph baselines with $\operatorname{fill}(T_j) = \emptyset$ and $\operatorname{border}(T_j) = \emptyset$). Treating a text container's border or background box as part of the text bundles geometry and typography together; instead, any box or border is an independent member of $\mathcal{G}$, and typography $T_j$ is positioned as a baseline curve $\mathbf{r}_j(s)$ responding to the local directional force of $G_i$ or $P_k$ in $\Omega = [0, 1]^2$, balanced by orthogonal ($0^\circ / 90^\circ$) functional anchors so the entire canvas never collapses into a single rigid tilt.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `mode` | enum | `parallel \| orthogonal \| tangent \| radial \| ridge` | `parallel` | Orientation relation between typographic baseline $\mathbf{b}_j(s)$ and geometric tangent $\mathbf{t}_i(s)$ |
| `tau_deg` | degrees ($^\circ$) | $0.0\text{–}5.0$ | `0.0` | Maximum angular deviation $|\theta_{T_j} - \theta_{\text{target}}|$ for non-accidental alignment |
| `d0_norm` | normalized $\Omega$ | $-0.08\text{–}0.08$ | `0.018` | Signed normal offset from geometric boundary $\gamma_i(s)$ along $\mathbf{n}_i(s)$ ($0$ = riding on contour) |

## Formula & Procedural Algorithm
On $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$, let $\mathcal{G} \perp \mathcal{T}$ denote decoupled layers where $\operatorname{fill}(T_j) = \emptyset$ and $\operatorname{border}(T_j) = \emptyset$. Given a geometric edge, axis, circle arc, or ridge curve $\gamma_i(s) \subset \Omega$ with unit tangent $\mathbf{t}_i(s)$ and unit normal $\mathbf{n}_i(s)$, the coupled typographic baseline $\mathbf{r}_j(s)$ is:
$$\mathbf{r}_j(s) = \gamma_i(s) + d_0\,\mathbf{n}_i(s), \qquad \mathbf{b}_j(s) = \frac{\mathbf{r}'_j(s)}{\|\mathbf{r}'_j(s)\|}$$
satisfying $|\theta_{T_j}(s) - \theta_{G_i}(s)| \le \tau$ (for `parallel` / `ridge`), $|\theta_{T_j}(s) - (\theta_{G_i}(s) \pm 90^\circ)| \le \tau$ (for `orthogonal`), and *A Contrario* non-accidentalness $\text{NFA} = N_T \cdot \mathbb{P}(|\theta_{T_j} - \theta_{G_i}| \le \tau) < \varepsilon$.

For direct LLM authoring, symbolic geometric references may be used interchangeably with explicit vectors—for example, given triangle $\triangle ABC \in \mathcal{G}$ or circle $C_1(\mathbf{c}, R) \in \mathcal{G}$, binding naked text $T_1$ as `parallel_to(edge="AC", d0=0.02)` (baseline parallel to edge $AC$ at normal offset $d_0$) or `tangent_to(circle="C1", theta=45deg)`.

```text
function couple_naked_typography(G_curve, text_run, mode = "parallel", d0 = 0.018, tau_deg = 0.0):
  assert text_run.background == none and text_run.border == none
  for s in arc_length_samples(G_curve):
    t_vec = unit_tangent(G_curve, s)
    n_vec = unit_normal(G_curve, s)
    baseline_pos = G_curve(s) + d0 * n_vec
    theta_G = atan2(t_vec.y, t_vec.x)
    theta_T = theta_G if mode in ("parallel", "ridge", "tangent") else theta_G + 90.0
    assert abs(angle_diff(theta_T, theta_T)) <= tau_deg
  return { baseline: baseline_pos, angle_deg: theta_T, min_apca_Lc: 75 }
```

## Grounded References & Standards
- **A. Desolneux, L. Moisan, & J.-M. Morel (2000, 2008)**, *Meaningful alignments* (IJCV 40:1) & *From Gestalt Theory to Image Analysis* (*A Contrario* NFA & Helmholtz Principle for parallelism/alignment).
- **D. J. Field, A. Hayes, & R. F. Hess (1993)**, *Contour integration by the human visual system: Evidence for a local "association field"* (*Vision Research* 33:2, co-oriented good continuation).
- **C.-Q. Zou et al. (2016)**, *Legible Compact Calligrams* (*ACM TOG / SIGGRAPH*, geometry-aligned path orientation & legibility energy).
