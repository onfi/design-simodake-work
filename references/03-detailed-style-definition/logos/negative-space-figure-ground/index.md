# Logo: Negative Space Figure-Ground

`@references/03-detailed-style-definition/logos/negative-space-figure-ground(figure_ratio=0.58, min_bridge_ratio=0.08)`

## Intent & Definition
- Dual-reading mark where background void forms a secondary recognizable silhouette (Gestalt figure-ground reversal).
- Requires strict minimum aperture and bridge widths so the negative-space form does not collapse at small print or screen sizes.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `figure_ratio` | ratio | $0.45$–$0.70$ | `0.58` | Positive ink area fraction of bounding box |
| `min_bridge_ratio` | ratio | $0.06$–$0.14$ | `0.08` | Minimum positive/negative channel width vs. mark size |

## Formula & Procedural Algorithm
Figure-ground balance approaches perceptual equilibrium near $A_{\text{pos}} / A_{\text{total}} \approx 0.50$–$0.62$:
$$w_{\text{channel}} \ge r_{\text{bridge}} \cdot S, \quad \Delta A = |A_{\text{pos}} - A_{\text{neg}}| \le 0.24 \cdot A_{\text{total}}$$

```text
function construct_figure_ground_mark(primary_shape, hidden_void, S = 100):
  assert area_ratio(primary_shape) in [0.45, 0.70]
  carved = boolean_difference(primary_shape, hidden_void)
  assert min_feature_width(carved) >= 0.08 * S
  return carved
```

## Grounded References & Standards
- **Max Wertheimer & Edgar Rubin**, *Gestalt Figure-Ground Organization*.
- **Rudolf Arnheim**, *Art and Visual Perception*.
