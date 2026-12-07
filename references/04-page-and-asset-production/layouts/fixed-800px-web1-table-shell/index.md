# Layout: Fixed 800px Web 1.0 Table Shell

`@references/04-page-and-asset-production/layouts/fixed-800px-web1-table-shell(shell_w=780px, nav_w=160px, cell_pad=8px)`

## Intent & Definition
Early-web fixed-width ($760\text{–}800\text{px}$) nested-cell layout frame bounded by crisp 1px structural borders, bevel dividers, left navigation sidebar, top banner strip, and dense hyperlinked content panes centered in an empty viewport margin.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `shell_w` | length | $760\text{–}800\text{px}$ | `780px` | Total fixed width of the centered outer table shell |
| `nav_w` | length | $140\text{–}200\text{px}$ | `160px` | Fixed width of the left-hand navigation directory column |
| `cell_pad` | length | $4\text{–}12\text{px}$ | `8px` | Uniform internal cell padding inside structural compartments |

## Formula & Procedural Algorithm
$$x_0 = \max\!\left(0,\; \left\lfloor \frac{W_{\text{vp}} - W_{\text{shell}}}{2} \right\rfloor\right), \quad W_{\text{main}} = W_{\text{shell}} - W_{\text{nav}} - 3 b$$

```text
function layout_web1_table_shell(W_vp, H_vp, shell_w, nav_w, cell_pad, border=1):
  x0 = max(0, floor((W_vp - shell_w) / 2))
  banner = rect(x0, 0, shell_w, 90)
  nav_col = rect(x0, 90 + border, nav_w, H_vp - 90 - border)
  main_w = shell_w - nav_w - 3 * border
  main_col = rect(x0 + nav_w + border, 90 + border, main_w, H_vp - 90 - border)
  return (inset(banner, cell_pad), inset(nav_col, cell_pad), inset(main_col, cell_pad))
```

## Grounded References & Standards
- **Early-Web Fixed-Viewport Tabular Shell**, 800×600 display-era centered container geometry with 1px structural cell rules.
- **W3C Box Model & Cell-Spacing Geometry**, deterministic fixed-pixel column partitioning.
