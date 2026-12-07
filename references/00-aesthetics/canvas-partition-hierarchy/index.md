# Aesthetics: Canvas Partition & Visual Role Hierarchy

`@references/00-aesthetics/canvas-partition-hierarchy(default_cut_mode=ortho, main_share=0.58, sub_count=3, aspect_min_portrait=0.85, scroll_overlap=0.25)`

## Intent & Definition
Defines the universal screen-subdivision foundation shared across all visual styles: **cutting the canvas like slicing a cake**. **Orthogonal vertical/horizontal cuts ($\Gamma_{\text{ortho}}$) are the default baseline** whenever no oblique, polar, or strip style is explicitly requested. Given a target plane of aspect ratio $\alpha = W / H$ ($4:3$, $16:9$, or portrait mobile $9:16$), a style-specific operator $\Gamma_{\text{style}}$ applies a small set of **geometric cuts** across $\Omega = [0, 1]^2$, slicing $\Omega$ into contiguous faces $\{F_{\text{main}}, F_1, \dots, F_k\}$ ($k \in [2, 5]$) so that content and UI elements are placed **inside** those sliced faces. **Cut lines $\Gamma_{\text{style}}$ are structural subdivision boundaries, not mandatory visible strokes**: whether a cut boundary is drawn as a visible rule, expressed as a color-field edge, or left completely invisible (pure whitespace/alignment) is decided solely by the chosen Phase 2/3 visual style. For scrollable Web pages, consecutive viewport frames $\Omega_n, \Omega_{n+1}$ maintain **continuous cut-line alignment across a $25\%$ vertical overlap window** so scrolling never produces jarring geometric seams.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `default_cut_mode` | enum | `ortho \| diag \| polar \| strip` | `ortho` | Default cut operator when no non-orthogonal style is specified |
| `main_share` | area ratio $\mu$ | $0.45\text{–}0.72$ | `0.58` | Fraction of canvas area $\Omega$ belonging to the dominant face $F_{\text{main}}$ |
| `sub_count` | integer $k$ | $2\text{–}5$ | `3` | Number of secondary sliced faces $\{F_1, \dots, F_k\}$ |
| `aspect_min_portrait` | ratio $\alpha$ | $0.65\text{–}1.00$ | `0.85` | Aspect threshold below which $\Gamma_{\text{style}}$ re-orients its cut angles for vertical screens |
| `scroll_overlap` | ratio | $0.20\text{–}0.30$ | `0.25` | Vertical overlap fraction between consecutive Web scroll frames ($\Omega_n$ bottom $25\%$ $\leftrightarrow$ $\Omega_{n+1}$ top $25\%$) |

## Formula & Procedural Algorithm
On $\Omega = [0, 1]^2$ ($\alpha = W / H$), let $\Gamma_{\text{style}} = \{\gamma_1, \dots, \gamma_m\} \subset \Omega$ be a set of $m$ cutting curves/segments (lines, circles). Every straight cut $\gamma_i$ satisfies the **Boundary-to-Boundary Invariant**: it spans completely across its target face $F_m$ from $\partial F_m$ to $\partial F_m$ ($\gamma_i = \{(u, v) \in F_m \mid a_i u + b_i v = c_i\}$) and never terminates in mid-air. Intersecting oblique chords naturally carve wedge faces. The planar arrangement $\Omega \setminus \bigcup_{i=1}^m \gamma_i$ induces $k + 1$ connected faces:
$$\Omega = F_{\text{main}} \sqcup F_1 \sqcup \dots \sqcup F_k, \qquad k \in \{2, 3, 4, 5\}$$
$$\mu(F_{\text{main}}) \in [0.45, 0.72], \qquad \mu(F_j) \in [0.04, 0.22], \qquad \partial F_i \subset \Gamma_{\text{style}} \cup \partial\Omega$$
Styles differ solely in **how their cuts $\Gamma_{\text{style}}$ slice $\Omega$**:
- **Orthogonal Cuts** ($\Gamma_{\text{ortho}}$): Axis-aligned guillotine lines $u = u_i$, $v = v_j$ slicing $\Omega$ into $k+1$ clean rectangles (Swiss, Mondrian/De Stijl).
- **Oblique & Wedge Cuts** ($\Gamma_{\text{diag}}$): Diagonal chord(s) $L_1$ + acute ray pair (wedge) + optional circle $C_1$ slicing $\Omega$ into asymmetric triangular/curved faces (Avant-Garde, Constructivist).
- **Radial / Polar Cuts** ($\Gamma_{\text{polar}}$): Central circle $C_1$ (forming an uncut core face $F_{\text{main}}$) + $k$ rays spanning from $\partial C_1$ outward to $\partial \Omega$ at angles $\theta_j$ slicing only the outer annular ring $\Omega \setminus C_1$ into $k$ wedge sectors (Futurist, Mandala).
- **Strip / Obi Cut** ($\Gamma_{\text{strip}}$): Single primary cut at $u = r$ (landscape) or $v = 1 - r$ (portrait) + $k-1$ perpendicular sub-cuts inside the narrow band (Obi, Lookbook).

**Web Scroll-Continuity Invariant ($25\%$ Overlap Window)**: For scrollable Web pages composed of stacked frames $\Omega_0, \Omega_1, \dots$, the bottom $25\%$ of $\Omega_n$ ($[0,1]\times[0.75, 1.0]$) becomes the top $25\%$ of the scrolled viewport $\Omega_{n+1}$ ($[0,1]\times[0.00, 0.25]$). Any cut exiting $\Omega_n$ at $(u_{\text{exit}}, 1)$ with tangent $\mathbf{t}$ must enter $\Omega_{n+1}$ at $(u_{\text{exit}}, 0)$ with matching tangent $\mathbf{t}$ (or terminate cleanly at a full-width horizontal seam cut $v = v_s$):
$$\Gamma_n \cap \{v = 1\} = \Gamma_{n+1} \cap \{v = 0\}, \qquad \mathbf{t}_n(u_{\text{exit}}, 1) = \mathbf{t}_{n+1}(u_{\text{exit}}, 0)$$

```text
function slice_canvas_like_cake(W, H, cut_generator = ortho_cuts, main_share = 0.58, k = 3, prev_exit_cuts = []):
  assert 2 <= k <= 5
  assert 0.45 <= main_share <= 0.72
  alpha = W / H
  cuts = cut_generator(Omega=[0,1]^2, alpha=alpha, main_share=main_share, k=k, entry_cuts=prev_exit_cuts)
  faces = planar_subdivision(Omega, cuts)
  F_main = argmax(faces, key=area)
  F_subs = [f for f in faces if f != F_main]
  assert 0.45 <= area(F_main) <= 0.72
  assert len(F_subs) == k
  exit_cuts = extract_bottom_boundary_intersections(cuts, v = 1.0)
  return { cuts: cuts, F_main: F_main, F_subs: F_subs, exit_cuts: exit_cuts }
```

## Grounded References & Standards
- **48-Pattern Planar Partition Catalog**: [canvas-partition-catalog.md](../canvas-partition-catalog.md) (8 geometric families × 6 boundary-to-boundary cut patterns `P01`–`P48`).
- **Computational Geometry (Planar Arrangements)**: Line, ray, and circle arrangements partitioning $\Omega = [0,1]^2$ into face cells.
- **Johannes Itten**, *The Art of Color & Form* (dominant-subordinate area proportioning).
- **O'Donovan, Agarwala, & Hertzmann (2014)**, *Learning Layouts for Single-Page Graphic Designs* (focal visual weight and whitespace balance).
