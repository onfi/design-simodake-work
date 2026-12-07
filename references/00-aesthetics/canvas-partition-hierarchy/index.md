# Aesthetics: Canvas Partition & Visual Role Hierarchy

`@references/00-aesthetics/canvas-partition-hierarchy(main_share=0.58, sub_count=3, aspect_min_portrait=0.85)`

## Intent & Definition
Defines the universal screen-partition foundation shared across all visual styles before style-specific geometry is applied. Given any target plane of aspect ratio $\alpha = W / H$ ($4:3$, $16:9$, or portrait mobile $9:16$), the composition partitions $\Omega = [0, 1]^2$ into **one dominant primary region** $R_{\text{main}}$ (the main visual and core focal statement occupying the majority of the canvas) and **$k \in [2, 5]$ supporting regions** $\{R_{\text{sub},1}, \dots, R_{\text{sub},k}\}$ (lead copy, primary action, navigation, metadata, or secondary callouts). Different styles do not abandon this hierarchy—they implement different geometric partition operators $\Pi_{\text{style}}$ to cut $\Omega$.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `main_share` | area ratio $\mu$ | $0.45\text{–}0.72$ | `0.58` | Fraction of canvas area $\Omega$ allocated to $R_{\text{main}}$ |
| `sub_count` | integer $k$ | $2\text{–}5$ | `3` | Number of supporting content/UI regions $\{R_{\text{sub},1..k}\}$ |
| `aspect_min_portrait` | ratio $\alpha$ | $0.65\text{–}1.00$ | `0.85` | Aspect threshold below which $\Pi_{\text{style}}$ adapts from horizontal/diagonal to vertical/stacked partition |

## Formula & Procedural Algorithm
On the normalized canvas $\Omega = [0, 1]^2$ for physical dimensions $W \times H$ ($\alpha = W / H$), a style-specific partition operator $\Pi_{\text{style}}$ maps $(\Omega, \alpha, k)$ to disjoint or layered regions satisfying the universal area-budget invariant:
$$\Pi_{\text{style}}(\Omega, \alpha, k) = \bigl(R_{\text{main}},\; \{R_{\text{sub},1}, \dots, R_{\text{sub},k}\}\bigr), \qquad k \in \{2, 3, 4, 5\}$$
$$\mu(R_{\text{main}}) \in [0.45, 0.72], \qquad \mu(R_{\text{sub},j}) \in [0.04, 0.18], \qquad \mu(R_{\text{main}}) + \sum_{j=1}^{k} \mu(R_{\text{sub},j}) + \mu(R_{\text{void}}) = 1$$
Style families differ solely in the geometry of $\Pi_{\text{style}}$:
- **Orthogonal Grid** ($\Pi_{\text{ortho}}$): Axis-aligned column/row cuts (Swiss, Editorial, Bento).
- **Oblique / Diagonal** ($\Pi_{\text{diag}}$): Half-plane line split + wedge/disc carving $R_{\text{main}}$, leaving $k$ triangular/corner pockets for $R_{\text{sub},j}$ (Avant-Garde, Constructivist).
- **Polar / Radial** ($\Pi_{\text{polar}}$): Central core $R_{\text{main}}$ + $k$ angular sectors $\Delta\theta = 2\pi / k$ (Mandala, Futurist).
- **Perimeter Strip** ($\Pi_{\text{strip}}$): Dominant $(1 - r)$ artwork $R_{\text{main}}$ + $r$-width band subdivided into $k$ slots (Obi, Lookbook).

```text
function partition_canvas_hierarchy(W, H, style_operator, main_share = 0.58, k = 3):
  assert 2 <= k <= 5
  assert 0.45 <= main_share <= 0.72
  alpha = W / H
  mode = "portrait" if alpha < 0.85 else "landscape"
  R_main, R_subs = style_operator(Omega=[0,1]^2, alpha=alpha, mode=mode, main_share=main_share, k=k)
  assert 0.45 <= area(R_main) <= 0.72
  assert len(R_subs) == k
  return (R_main, R_subs)
```

## Grounded References & Standards
- **Johannes Itten**, *The Art of Color & Form* (dominant-subordinate area proportioning).
- **O'Donovan, Agarwala, & Hertzmann (2014)**, *Learning Layouts for Single-Page Graphic Designs* (focal visual weight and whitespace budgeting).
- **W3C CSS Grid & Media Queries**, aspect-ratio-adaptive layout restructuring across desktop ($16:9$, $4:3$) and mobile ($9:16$).
