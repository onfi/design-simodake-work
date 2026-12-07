# Layout: Bento Asymmetric Feature Grid

`@references/04-page-and-asset-production/layouts/bento-asymmetric-feature-grid(cols=12, gap=16px, min_card_span=4)`

## Intent & Definition
Modular multi-cell grid combining heterogeneous card spans (2x1, 1x2, 2x2) within a strict orthogonal track system to present varied feature hierarchies simultaneously.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cols` | integer | $6\text{–}12$ | `12` | Base orthogonal column count |
| `gap` | length | $12\text{–}24\text{px}$ | `16px` | Uniform gutter between grid cells |
| `min_card_span` | columns | $3\text{–}6$ | `4` | Minimum column span per feature card on desktop |

## Formula & Procedural Algorithm
$$u = \frac{W - g(C - 1)}{C}, \quad W_{\text{cell}}(s) = s \cdot u + (s - 1) \cdot g$$

```text
function place_bento_grid(W, C, g, spans):
  u = (W - g * (C - 1)) / C
  cells = []
  for (col, row, cs, rs) in spans:
    x = col * (u + g)
    y = row * (u + g)
    cells.append(rect(x, y, cs * u + (cs - 1) * g, rs * u + (rs - 1) * g))
  return cells
```

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design*.
- **W3C CSS Grid Layout Module Level 2**, Implicit & Explicit Track Sizing.
