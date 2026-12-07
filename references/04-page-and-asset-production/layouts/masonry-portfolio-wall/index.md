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
$$C = \max\left(1, \left\lfloor \frac{W + g}{W_{\min} + g} \right\rfloor\right), \quad c^* = \arg\min_{c \in [0, C-1]} H[c]$$

```text
function pack_masonry(items, W, min_col_w, g):
  C = max(1, floor((W + g) / (min_col_w + g)))
  col_w = (W - g * (C - 1)) / C
  heights = [0] * C
  for item in items:
    c = argmin(heights)
    h = col_w / item.aspect
    place(item, x=c * (col_w + g), y=heights[c], w=col_w, h=h)
    heights[c] += h + g
```

## Grounded References & Standards
- **W3C CSS Grid Layout Level 3**, Masonry Layout Specification.
- **Donald Knuth**, *The Art of Computer Programming* (Greedy Bin Packing).
