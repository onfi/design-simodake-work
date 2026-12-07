# Layout Deep-Dive: Temporal & Scan-Path

`@references/04-page-and-asset-production/layouts/temporal-and-scan-path(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
On the normalized viewport canvas $\Omega = [0, 1]^2$ (mapped via $(X, Y) = (uW, vH_{\text{vp}})$), the F-shaped visual scan-path prioritizes three nested focal regions:
$$R_{\text{scan},1} = [0, 1] \times [0, 0.22], \quad R_{\text{scan},2} = [0, 0.65] \times [0.22, 0.42], \quad R_{\text{stem}} = [0, 0.28] \times [0.42, 1]$$
with area measures $\mu(R_{\text{scan},1}) = 0.22$, $\mu(R_{\text{scan},2}) = 0.13$, and $\mu(R_{\text{stem}}) = 0.1624$. Along the temporal axis, normalized scroll progress $t \in [0, 1]$ selects the active step $i_{\text{active}}$ among $N$ states:
$$t = \text{clamp}\!\left(\frac{y_{\text{scroll}} - y_{\text{start}}}{y_{\text{end}} - y_{\text{start}}},\; 0,\; 1\right), \quad i_{\text{active}} = \min(N - 1,\; \lfloor t \cdot N \rfloor)$$

```text
function update_scrollytelling(W, H_vp, scroll_y, start_y, end_y, steps):
  R_scan1 = rect(0.0, 0.00, 1.00, 0.22)
  R_scan2 = rect(0.0, 0.22, 0.65, 0.20)
  R_stem  = rect(0.0, 0.42, 0.28, 0.58)
  t = clamp((scroll_y - start_y) / (end_y - start_y), 0.0, 1.0)
  active_idx = min(len(steps) - 1, floor(t * len(steps)))
  return (steps[active_idx], [scale(R, W, H_vp) for R in (R_scan1, R_scan2, R_stem)])
```

## Grounded References & Standards
- **Nielsen Norman Group (NN/g)**, *F-Shaped Pattern of Reading on the Web*.
- **W3C**, *CSS Media Queries Level 5* (`prefers-reduced-motion` for scrollytelling).
