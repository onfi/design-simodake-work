# Motion & Interaction: Morphing SVG Path Transition

`@references/04-page-and-asset-production/motion-and-interaction/morphing-svg-path-transition(path vertex interpolation, normalized commands, shape morph)`

## Intent & Definition
Interpolates between two SVG `<path>` `d` strings with matching command structures and vertex counts to smoothly morph icons or decorative shapes.

## Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `vertex_count` | `int` | `24` | Normalized number of control points per path. |
| `duration_ms` | `int` | `450` | Duration of the shape morph. |
| `easing` | `cubic-bezier` | `(0.4, 0, 0.2, 1)` | Standard symmetric ease-in-out curve. |

## Formula & Procedural Algorithm
$\mathbf{P}_i(t) = (1 - E(t))\mathbf{A}_i + E(t)\mathbf{B}_i$ for each normalized vertex $i \in \{1, \dots, N\}$.

```text
normalize source path A and target path B to identical command sequence and N vertices
on each frame with eased progress u = E(t):
  for i in 0..N-1: P[i] = lerp(A[i], B[i], u)
  serialize P into SVG path d attribute
```

## Grounded References & Standards
- W3C Scalable Vector Graphics (SVG) 2 (`d` path data).
- W3C CSS Animations Level 1 (`d: path(...)` where supported).
