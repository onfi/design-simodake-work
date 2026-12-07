# Color System: Atmospheric Mesh Gradient Stops

`@references/03-detailed-style-definition/color-systems/atmospheric-mesh-gradient-stops(nodes=4, hue_spread=60)`

## Intent & Definition
Defines multi-point radial/mesh gradient stops in OKLCH space so that atmospheric backgrounds blend smoothly without muddy grey midpoints or banding.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `nodes` | integer | $3\text{–}6$ | `4` | Number of radial mesh control nodes |
| `hue_spread` | degrees ($^\circ$) | $30\text{–}120$ | `60` | Total hue arc across mesh nodes |

## Formula & Procedural Algorithm
Interpolating in OKLCH preserves chroma $C$ along the shortest hue arc $\Delta h \le 120^\circ$, avoiding the desaturated grey midpoint of sRGB linear interpolation:
$$c(t) = \text{oklch}\big((1-t)L_1 + t L_2,\; (1-t)C_1 + t C_2,\; h_1 + t\,\Delta h\big)$$

```text
function build_mesh_gradient_nodes(h0 = 210, spread = 60, n = 4):
  nodes = []
  for i in 0 .. n - 1:
    h = (h0 + (i / (n - 1)) * spread) mod 360
    L = 0.72 - (i % 2) * 0.14
    nodes.append(oklch(L, 0.16, h))
  return nodes
```

## Grounded References & Standards
- **Björn Ottosson (2020)**, *Oklab / OKLCH* perceptual gradient interpolation.
- **W3C**, *CSS Color Module Level 4* (`in oklch` color interpolation).
- **Porter-Duff (1984)**, *Compositing Digital Images* (alpha-blended radial field layering).
