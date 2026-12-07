# Berlyne–Wundt Complexity Curve

`@references/00-aesthetics/berlyne-wundt-complexity-curve(arousal_target=0.55, perturbation=0.04)`

## Intent & Definition
Models hedonic preference as an inverted-U (Wundt) curve against complexity, novelty, and arousal potential: trivial auto-shape simplicity ($C \to 0$) feels boring, while chaotic overload ($C \to 1$) causes fatigue. Use this curve to hit the expressive sweet spot—clean structure animated by a controlled perturbation $\epsilon \in [0.02, 0.08]$.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `arousal_target` | ratio | $[0.40, 0.70]$ | `0.55` | Target position near the inverted-U peak |
| `perturbation` | ratio | $[0.02, 0.08]$ | `0.04` | Controlled asymmetry / organic deviation $\epsilon$ |

## Formula & Procedural Algorithm
Inverted-U hedonic response $H(C)$ peaking at optimal complexity $C^* \approx 0.55$:
$$H(C) = H_{\max} - k\,(C - C^*)^2, \quad \epsilon \in [0.02, 0.08]$$

```text
function check_wundt_sweet_spot(complexity_norm, c_star = 0.55, tol = 0.15):
  hedonic = 1.0 - ((complexity_norm - c_star) ** 2) / (c_star ** 2)
  assert abs(complexity_norm - c_star) <= tol
  return hedonic
```

## Grounded References & Standards
- **Daniel E. Berlyne (1971)**, *Aesthetics and Psychobiology* (Wundt inverted-U arousal curve).
