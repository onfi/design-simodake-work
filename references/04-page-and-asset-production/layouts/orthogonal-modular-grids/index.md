# Layout Deep-Dive: Orthogonal & Modular Grids

`@references/04-page-and-asset-production/layouts/orthogonal-modular-grids(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition
```text
function place_masonry(items, col_w, gap, cols):
  heights = [0] * cols
  for item in items:
    c = argmin(heights)
    place(item, x = c * (col_w + gap), y = heights[c], w = col_w)
    heights[c] += item.height + gap
```

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
unit = (W - g * (C - 1)) / C
cell_rect(c, r, cs, rs) = (c*(unit+g), r*(unit+g), cs*unit + (cs-1)*g, rs*unit + (rs-1)*g)
```

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
- **Jan Tschichold**, *The Form of the Book* (Van de Graaf Canon).
