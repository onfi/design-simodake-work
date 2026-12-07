# Color System: Sixty-Thirty-Ten Accent Dominance

`@references/03-detailed-style-definition/color-systems/sixty-thirty-ten-accent-dominance(dominant_pct=60, secondary_pct=30, accent_pct=10)`

## Intent & Definition
Enforces strict visual-weight budgeting across the viewport: $60\%$ neutral canvas, $30\%$ secondary structural surfaces, and $10\%$ high-chroma focal accent to prevent visual fatigue and clarify call-to-action hierarchy.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `dominant_pct` | percentage ($\%$) | $55\text{–}70$ | `60` | Neutral canvas area budget |
| `secondary_pct` | percentage ($\%$) | $20\text{–}35$ | `30` | Secondary surface/container area budget |
| `accent_pct` | percentage ($\%$) | $5\text{–}15$ | `10` | High-chroma focal accent area budget |

## Formula & Procedural Algorithm
Partition the unit canvas $\Omega = [0,1]^2$ into measurable color regions $\Omega = \bigsqcup_{i=1}^{3} R_i$ with Lebesgue area measure $\mu(R_i)$ and adjacency-coloring guard:
$$\mu(R_{\text{dom}}) = 0.60, \quad \mu(R_{\text{sec}}) = 0.30, \quad \mu(R_{\text{acc}}) = 0.10, \quad \dim(\partial R_i \cap \partial R_j) = 1 \implies c(R_i) \neq c(R_j)$$

```text
function validate_60_30_10_budget(areas, chromas):
  assert abs(areas.dominant + areas.secondary + areas.accent - 1.0) < 0.01
  assert areas.accent <= 0.12
  assert chromas.dominant <= 0.02
  return true
```

## Grounded References & Standards
- **Johannes Itten**, *The Art of Color* (proportion and chromatic area balance).
- **Josef Albers**, *Interaction of Color* (simultaneous contrast and area dominance).
- **W3C**, *WCAG 2.2* (SC 1.4.3 Contrast Minimum).
