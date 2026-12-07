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
On the normalized unit canvas $\Omega = [0, 1]^2$ (mapped to physical dimensions via $(X, Y) = (uW, vH)$) with normalized gutters $g_u = g / W$ and $g_v = g / H$, the orthogonal module dimensions for $C$ columns and $R$ rows are:
$$u_x = \frac{1 - (C - 1) g_u}{C}, \quad u_y = \frac{1 - (R - 1) g_v}{R}$$
A modular cell at column $c$ and row $r$ spanning $(c_s, r_s)$ tracks occupies the normalized region $R_{c,r} = [x_0, x_1] \times [y_0, y_1] \subset \Omega$ with area measure $\mu(R_{c,r}) = (x_1 - x_0)(y_1 - y_0)$:
$$x_0 = c(u_x + g_u), \quad x_1 = x_0 + c_s u_x + (c_s - 1) g_u, \quad y_0 = r(u_y + g_v), \quad y_1 = y_0 + r_s u_y + (r_s - 1) g_v$$

```text
function place_modular_cell(W, H, C, R, g, c, r, cs, rs):
  g_u, g_v = g / W, g / H
  u_x = (1.0 - g_u * (C - 1)) / C
  u_y = (1.0 - g_v * (R - 1)) / R
  x0 = c * (u_x + g_u)
  y0 = r * (u_y + g_v)
  w_u = cs * u_x + (cs - 1) * g_u
  h_u = rs * u_y + (rs - 1) * g_v
  R_cell = rect(x0, y0, w_u, h_u)             # normalized in Omega = [0, 1]^2
  return (R_cell, scale(R_cell, W, H))
```

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
- **Jan Tschichold**, *The Form of the Book* (Van de Graaf Canon).
