# Aesthetics: Canvas Partition & Visual Role Hierarchy

`@references/00-aesthetics/canvas-partition-hierarchy(main_share=0.58, sub_count=3, aspect_min_portrait=0.85)`

## Intent & Definition
Defines the universal screen-subdivision foundation shared across all visual styles: **cutting the canvas like slicing a cake**. Given a target plane of aspect ratio $\alpha = W / H$ ($4:3$, $16:9$, or portrait mobile $9:16$), a style-specific operator $\Gamma_{\text{style}}$ applies a small set of **geometric cuts** (straight chords, oblique wedges, circular arcs, radial rays, or orthogonal lines) across $\Omega = [0, 1]^2$. These cuts directly slice $\Omega$ into contiguous polygonal/curved **faces** $\{F_{\text{main}}, F_1, \dots, F_k\}$ ($k \in [2, 5]$) without placing rectangular container boxes inside the canvas—and **the cut lines themselves are expressed as the visible geometry** (rules, color-field boundaries, or wedges).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `main_share` | area ratio $\mu$ | $0.45\text{–}0.72$ | `0.58` | Fraction of canvas area $\Omega$ belonging to the dominant face $F_{\text{main}}$ |
| `sub_count` | integer $k$ | $2\text{–}5$ | `3` | Number of secondary sliced faces $\{F_1, \dots, F_k\}$ |
| `aspect_min_portrait` | ratio $\alpha$ | $0.65\text{–}1.00$ | `0.85` | Aspect threshold below which $\Gamma_{\text{style}}$ re-orients its cut angles for vertical screens |

## Formula & Procedural Algorithm
On $\Omega = [0, 1]^2$ ($\alpha = W / H$), let $\Gamma_{\text{style}} = \{\gamma_1, \dots, \gamma_m\} \subset \Omega$ be a set of $m$ cutting curves/segments (lines, circles). Every straight cut $\gamma_i$ satisfies the **Boundary-to-Boundary Invariant**: it spans completely across its target face $F_m$ from $\partial F_m$ to $\partial F_m$ ($\gamma_i = \{(u, v) \in F_m \mid a_i u + b_i v = c_i\}$) and never terminates in mid-air. Intersecting oblique chords naturally carve wedge faces. The planar arrangement $\Omega \setminus \bigcup_{i=1}^m \gamma_i$ induces $k + 1$ connected faces:
$$\Omega = F_{\text{main}} \sqcup F_1 \sqcup \dots \sqcup F_k, \qquad k \in \{2, 3, 4, 5\}$$
$$\mu(F_{\text{main}}) \in [0.45, 0.72], \qquad \mu(F_j) \in [0.04, 0.22], \qquad \partial F_i \subset \Gamma_{\text{style}} \cup \partial\Omega$$
Styles differ solely in **how their cuts $\Gamma_{\text{style}}$ slice $\Omega$**:
- **Orthogonal Cuts** ($\Gamma_{\text{ortho}}$): Axis-aligned guillotine lines $u = u_i$, $v = v_j$ slicing $\Omega$ into $k+1$ clean rectangles (Swiss, Mondrian/De Stijl).
- **Oblique & Wedge Cuts** ($\Gamma_{\text{diag}}$): Diagonal chord(s) $L_1$ + acute ray pair (wedge) + optional circle $C_1$ slicing $\Omega$ into asymmetric triangular/curved faces (Avant-Garde, Constructivist).
- **Radial / Polar Cuts** ($\Gamma_{\text{polar}}$): Central circle $C_1$ + $k$ rays from $\mathbf{c}$ at angles $\theta_j$ slicing the outer ring into $k$ wedge sectors (Futurist, Mandala).
- **Strip / Obi Cut** ($\Gamma_{\text{strip}}$): Single primary cut at $u = r$ (landscape) or $v = 1 - r$ (portrait) + $k-1$ perpendicular sub-cuts inside the narrow band (Obi, Lookbook).

```text
function slice_canvas_like_cake(W, H, cut_generator, main_share = 0.58, k = 3):
  assert 2 <= k <= 5
  assert 0.45 <= main_share <= 0.72
  alpha = W / H
  cuts = cut_generator(Omega=[0,1]^2, alpha=alpha, main_share=main_share, k=k)
  faces = planar_subdivision(Omega, cuts)
  F_main = argmax(faces, key=area)
  F_subs = [f for f in faces if f != F_main]
  assert 0.45 <= area(F_main) <= 0.72
  assert len(F_subs) == k
  return { cuts: cuts, F_main: F_main, F_subs: F_subs }
```

## Grounded References & Standards
- **Computational Geometry (Planar Arrangements)**: Line, ray, and circle arrangements partitioning $\Omega = [0,1]^2$ into face cells.
- **Johannes Itten**, *The Art of Color & Form* (dominant-subordinate area proportioning).
- **O'Donovan, Agarwala, & Hertzmann (2014)**, *Learning Layouts for Single-Page Graphic Designs* (focal visual weight and whitespace balance).
