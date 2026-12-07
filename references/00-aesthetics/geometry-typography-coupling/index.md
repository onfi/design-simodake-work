# Aesthetics: Geometry–Typography Spatial Coupling

`@references/00-aesthetics/geometry-typography-coupling(mode=parallel, tau_deg=0.0, offset_norm=0.02)`

## Intent & Definition
Establishes a universal mathematical coupling $\mathcal{C}(T_j, G_i)$ between geometric shapes/patterns $G_i \subset \Omega = [0, 1]^2$ and typographic blocks $T_j$. Rather than treating geometry as decorative background behind axis-aligned ($0^\circ$) text, typography inherits its local coordinate basis, orientation, and containment boundary directly from the governing geometric primitive—producing non-accidental Gestalt grouping (*A Contrario* parallelism and co-oriented good continuation).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `mode` | enum | `parallel \| orthogonal \| tangent \| radial` | `parallel` | Orientation relation between typographic baseline $\mathbf{b}_j$ and geometric axis $\mathbf{e}_{i,\parallel}$ |
| `tau_deg` | degrees ($^\circ$) | $0.0\text{–}5.0$ | `0.0` | Maximum angular deviation $|\theta_{T_j} - \theta_{\text{target}}|$ for non-accidental alignment |
| `offset_norm` | normalized $\Omega$ | $0.00\text{–}0.10$ | `0.02` | Normal inset (inside) or edge clearance $d_0$ (flush beside) along $\mathbf{e}_{i,\perp}$ |

## Formula & Procedural Algorithm
On the normalized canvas $\Omega = [0, 1]^2$ with $(X, Y) = (uW, vH)$, every geometric primitive $G_i$ induces a local orthonormal frame $(\mathbf{o}_i, \mathbf{e}_{i,\parallel}, \mathbf{e}_{i,\perp})$ with axis angle $\theta_{G_i}$, where $\mathbf{e}_{i,\parallel} = (\cos\theta_{G_i}, \sin\theta_{G_i})$ and $\mathbf{e}_{i,\perp} = (-\sin\theta_{G_i}, \cos\theta_{G_i})$. A coupled typographic block $T_j$ with baseline vector $\mathbf{b}_j = (\cos\theta_{T_j}, \sin\theta_{T_j})$ satisfies:
$$\text{Parallel: } |\theta_{T_j} - \theta_{G_i}| \le \tau \iff \mathbf{b}_j \cdot \mathbf{e}_{i,\perp} \approx 0, \qquad \text{Orthogonal: } |\theta_{T_j} - (\theta_{G_i} \pm 90^\circ)| \le \tau$$
with spatial binding either **inside** $G_i$ ($T_j \subset \operatorname{inset}(G_i, d_0)$) or **edge-flush** along $\partial G_i$ ($\operatorname{dist}(T_j, \partial G_i) = d_0$ along $\mathbf{e}_{i,\perp}$), and perceptual non-accidentalness $\text{NFA} = N_T \cdot \mathbb{P}(|\theta_{T_j} - \theta_{G_i}| \le \tau) < \varepsilon$.

```text
function couple_typography_to_geometry(G, text_block, mode = "parallel", tau_deg = 0.0, d0 = 0.02, placement = "inside"):
  theta_G = G.axis_deg
  if mode == "parallel":
    theta_T = theta_G
  elif mode == "orthogonal":
    theta_T = theta_G + 90.0
  elif mode == "tangent":
    theta_T = tangent_angle_at(G, text_block.anchor)
  else:
    theta_T = radial_angle_at(G.center, text_block.anchor)

  assert abs(angle_diff(theta_T, theta_G if mode == "parallel" else theta_T)) <= tau_deg
  if placement == "inside":
    bounds = inset_polygon(G.region, d0)
  else:
    bounds = offset_along_normal(G.edge, d0)

  return { angle_deg: theta_T, frame_origin: G.origin, bounds: bounds, min_apca_Lc: 75 }
```

## Grounded References & Standards
- **A. Desolneux, L. Moisan, & J.-M. Morel (2000, 2008)**, *Meaningful alignments* (IJCV 40:1) & *From Gestalt Theory to Image Analysis* (*A Contrario* NFA & Helmholtz Principle for parallelism/alignment).
- **D. J. Field, A. Hayes, & R. F. Hess (1993)**, *Contour integration by the human visual system: Evidence for a local "association field"* (*Vision Research* 33:2, co-oriented good continuation).
- **C.-Q. Zou et al. (2016)**, *Legible Compact Calligrams* (*ACM TOG / SIGGRAPH*, geometry-aligned path orientation & legibility energy).
