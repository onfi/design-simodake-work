# Layout Deep-Dive: Product-Native & Developer Tools

`@references/04-page-and-asset-production/layouts/product-native-devtools(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
On the normalized unit canvas $\Omega = [0, 1]^2$ (mapped to physical dimensions via $(X, Y) = (uW, vH)$) with golden-ratio split $r = 0.618$ and normalized gutters $g_u = g / W$, $g_v = g / H$:
- For $W \ge 768\text{px}$ (horizontal split):
  $$R_{\text{primary}} = [0,\; r(1 - g_u)] \times [0, 1], \quad R_{\text{secondary}} = [r(1 - g_u) + g_u,\; 1] \times [0, 1]$$
  with area measures $\mu(R_{\text{primary}}) = r(1 - g_u)$, $\mu(R_{\text{secondary}}) = (1 - r)(1 - g_u)$, and proportion $\mu(R_{\text{primary}}) / \mu(R_{\text{secondary}}) = r / (1 - r) \approx 1.618$.
- For $W < 768\text{px}$ (vertical stack):
  $$R_{\text{primary}} = [0, 1] \times \left[0,\; \frac{1 - g_v}{2}\right], \quad R_{\text{secondary}} = [0, 1] \times \left[\frac{1 + g_v}{2},\; 1\right]$$

```text
function layout_split_screen(W, H, ratio=0.618, gap=32):
  if W < 768:
    g_v = gap / H
    R_pri = rect(0.0, 0.0, 1.0, 0.5 * (1.0 - g_v))
    R_sec = rect(0.0, 0.5 * (1.0 + g_v), 1.0, 0.5 * (1.0 - g_v))
  else:
    g_u = gap / W
    w1 = ratio * (1.0 - g_u)
    w2 = (1.0 - ratio) * (1.0 - g_u)
    R_pri = rect(0.0, 0.0, w1, 1.0)
    R_sec = rect(w1 + g_u, 0.0, w2, 1.0)
  return (scale(R_pri, W, H), scale(R_sec, W, H))
```

## Grounded References & Standards
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (tabular numerals & proportion).
- **Jakob Nielsen**, *Jakob's Law* (developer-native mental models).
