# Layout: Editorial Colophon Mega-Footer

`@references/04-page-and-asset-production/layouts/editorial-colophon-mega-footer(cols=5, colophon_span=2, pad_y=80px)`

## Intent & Definition
Multi-column closing band combining an editorial colophon or brand statement across leading columns with structured navigation groups, legal metadata, and newsletter capture.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cols` | integer | $4\text{–}6$ | `5` | Total grid columns in the footer band |
| `colophon_span` | columns | $1\text{–}3$ | `2` | Column span reserved for the colophon statement |
| `pad_y` | length | $48\text{–}120\text{px}$ | `80px` | Top and bottom vertical padding |

## Formula & Procedural Algorithm
$$W_{\text{colophon}} = s \cdot u + (s - 1) \cdot g, \quad N_{\text{nav\_cols}} = C - s$$

```text
function layout_colophon_footer(W, C, s, g, pad_y):
  u = (W - g * (C - 1)) / C
  colophon_w = s * u + (s - 1) * g
  nav_cols = C - s
  return (pad_y, colophon_w, nav_cols, u)
```

## Grounded References & Standards
- **Jan Tschichold**, *The Form of the Book* (Colophon & Closing Proportions).
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
