# Layout Deep-Dive: Product-Native & Developer Tools

`@references/04-page-and-asset-production/layouts/product-native-devtools(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function layout_split_screen(W, ratio = 0.618, left, right, gap = 32):
  if W < 768: return stack([left, right], gap)
  w1 = (W - gap) * ratio; w2 = (W - gap) * (1 - ratio)
  place(left, x = 0, w = w1); place(right, x = w1 + gap, w = w2)
```

## Grounded References & Standards
- **Robert Bringhurst (1992)**, *The Elements of Typographic Style* (tabular numerals & proportion).
- **Jakob Nielsen**, *Jakob's Law* (developer-native mental models).
