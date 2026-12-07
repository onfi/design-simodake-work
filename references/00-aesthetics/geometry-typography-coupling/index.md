# Aesthetics: Geometry–Typography Spatial Coupling

`@references/00-aesthetics/geometry-typography-coupling(mode=horizontal, tau_deg=0.0, d0_norm=0.018)`

## Intent & Definition
Establishes a strict separation between the **Geometric Layer** $\mathcal{G} = \{G_i\}$ (all borders, rules, bars, circles, triangles, and polygonal ridges), the **Photomontage / Media Layer** $\mathcal{P} = \{P_k\}$ (monochrome/duotone cutouts or geometrically clipped photography), and the **Unboxed Typographic Layer** $\mathcal{T} = \{T_j\}$ (naked glyph baselines with $\operatorname{fill}(T_j) = \emptyset$ and $\operatorname{border}(T_j) = \emptyset$). Treating a text container's border or background box as part of the text bundles geometry and typography together; instead, any box or border is an independent member of $\mathcal{G}$, and typography $T_j$ is positioned as a baseline curve $\mathbf{r}_j(s)$ inside a sliced face $F_i \subset \Omega = [0, 1]^2$.

**Default & Restraint Rule**: **Horizontal ($0^\circ$) is the universal default baseline** whenever no oblique/curved text orientation is explicitly specified. Non-horizontal modes (`edge_lerp`, oblique `parallel`, `tangent`, `radial`, `ridge`) are tricky expressive techniques—**do not select them in standard LLM-curated recommendations** unless the user explicitly requests them or a specifically non-orthogonal avant-garde style requires them.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `mode` | enum | `horizontal \| vertical \| parallel \| edge_lerp \| orthogonal \| tangent \| radial \| ridge` | `horizontal` | Orientation operator (`horizontal` $0^\circ$ is default; non-horizontal modes only when explicitly required) |
| `lerp_t` | ratio $t$ | $0.0\text{–}1.0$ | `0.5` | Angular interpolation weight $\theta_T = (1-t)\theta_1 + t\theta_2$ between two cut edges $e_1, e_2 \subset \partial F_i$ |
| `tau_deg` | degrees ($^\circ$) | $0.0\text{–}5.0$ | `0.0` | Maximum angular deviation $|\theta_{T_j} - \theta_{\text{target}}|$ for non-accidental alignment |
| `d0_norm` | normalized $\Omega$ | $-0.08\text{–}0.08$ | `0.018` | Signed normal offset from geometric boundary $\gamma_i(s)$ along $\mathbf{n}_i(s)$ ($0$ = riding on contour) |

## Formula & Procedural Algorithm
On $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$, let $\mathcal{G} \perp \mathcal{T}$ denote decoupled layers where $\operatorname{fill}(T_j) = \emptyset$ and $\operatorname{border}(T_j) = \emptyset$. Given a geometric edge, axis, circle arc, or ridge curve $\gamma_i(s) \subset \Omega$ with unit tangent $\mathbf{t}_i(s)$ and unit normal $\mathbf{n}_i(s)$, the coupled typographic baseline $\mathbf{r}_j(s)$ is:
$$\mathbf{r}_j(s) = \gamma_i(s) + d_0\,\mathbf{n}_i(s), \qquad \mathbf{b}_j(s) = \frac{\mathbf{r}'_j(s)}{\|\mathbf{r}'_j(s)\|}$$
satisfying $|\theta_{T_j}(s) - \theta_{G_i}(s)| \le \tau$ (for `parallel` / `ridge`), $|\theta_{T_j}(s) - (\theta_{G_i}(s) \pm 90^\circ)| \le \tau$ (for `orthogonal`), **cut-edge angular interpolation** $\theta_{T_j} = (1 - t)\theta_{e_1} + t\theta_{e_2}$ between two boundary cut segments $e_1, e_2 \subset \partial F_i$ (e.g., $t = 0.75$ inside a radial sector $F_4$, or bisector $t = 0.50$), or simple axis-aligned **horizontal ($0^\circ$) / vertical ($90^\circ$)** baselines. *A Contrario* non-accidentalness holds via $\text{NFA} = N_T \cdot \mathbb{P}(|\theta_{T_j} - \theta_{\text{ref}}| \le \tau) < \varepsilon$.

For direct LLM authoring, symbolic geometric references may be used interchangeably with explicit vectors—for example, `edge_lerp(e1="top", e2="bottom", t=0.75)` on face $F_4$, `parallel_to(edge="AC", d0=0.02)` on $\triangle ABC$, or `horizontal` / `vertical` when simplicity or narrow-flank legibility governs.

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
