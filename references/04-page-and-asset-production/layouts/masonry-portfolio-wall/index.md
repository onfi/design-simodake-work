# Layout: Masonry Portfolio Wall

`@references/04-page-and-asset-production/layouts/masonry-portfolio-wall(cols=3, gap=20px, min_col_w=280px)`

## Intent & Definition
Variable-height multi-column wall packing heterogeneous aspect-ratio artworks into the shortest available column to eliminate vertical whitespace gaps.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cols` | integer | $2\text{–}5$ | `3` | Number of vertical masonry tracks |
| `gap` | length | $12\text{–}32\text{px}$ | `20px` | Uniform horizontal and vertical gutter |
| `min_col_w` | length | $240\text{–}360\text{px}$ | `280px` | Minimum column width before responsive reflow |

## Formula & Procedural Algorithm
On the normalized unit canvas $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH)$) with horizontal gutter $g_u = g / W$, vertical gutter $g_v = g / H$, and canvas aspect $\alpha = W / H$, the track count $C$ and normalized column width $w_c$ are:
$$C = \max\left(1, \left\lfloor \frac{W + g}{W_{\min} + g} \right\rfloor\right), \quad w_c = \frac{1 - (C - 1) g_u}{C}, \quad c^* = \arg\min_{c \in [0, C-1]} y[c]$$
Each item $i$ with intrinsic aspect ratio $a_i$ is placed in the shortest column $c^*$ as a normalized rectangle $R_i = [x_i, x_i + w_c] \times [y_i, y_i + h_i] \subset \Omega$ with $x_i = c^*(w_c + g_u)$, $h_i = \frac{w_c \cdot \alpha}{a_i}$, and area measure $\mu(R_i) = w_c h_i = \frac{w_c^2 \alpha}{a_i}$.

```text
function pack_masonry(items, W, H, min_col_w, g):
  C = max(1, floor((W + g) / (min_col_w + g)))
  g_u, g_v = g / W, g / H
  w_c = (1.0 - g_u * (C - 1)) / C
  y_tracks = [0.0] * C
  placed = []
  for item in items:
    c = argmin(y_tracks)
    x_i = c * (w_c + g_u)
    h_i = (w_c * W) / (item.aspect * H)
    R_i = rect(x_i, y_tracks[c], w_c, h_i)      # normalized in Omega = [0, 1]^2
    placed.append((R_i, scale(R_i, W, H)))
    y_tracks[c] += h_i + g_v
  return placed
```

## Grounded References & Standards
- **W3C CSS Grid Layout Level 3**, Masonry Layout Specification.
- **Donald Knuth**, *The Art of Computer Programming* (Greedy Bin Packing).
