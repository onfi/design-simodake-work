# Aesthetics: Gestalt Grouping Quantitative

`@references/00-aesthetics/gestalt-grouping-quantitative(proximity_ratio=2.0, similarity_weight=0.6)`

## Intent & Definition
- Quantifies perceptual grouping via Gestalt Proximity, Similarity, and Common Region so related UI elements bind together without heavy divider clutter.
- Enforces that inter-group spacing exceeds intra-group spacing by at least `proximity_ratio`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `proximity_ratio` | ratio | $1.5$–$3.5$ | `2.0` | Minimum ratio of outer group gap to inner item gap |
| `similarity_weight` | ratio | $0.2$–$1.0$ | `0.6` | Weight of shared hue/shape/size in grouping strength |

## Formula & Procedural Algorithm
Perceived grouping affinity $G_{ij}$ decays exponentially with normalized spatial distance $d_{ij}$ and feature mismatch $\Delta f_{ij}$:
$$G_{ij} = \exp\left(-\frac{d_{ij}}{d_{\text{intra}}}\right) \cdot \left(1 - w_s \cdot \Delta f_{ij}\right), \quad d_{\text{inter}} \ge \rho_{\text{prox}} \cdot d_{\text{intra}}$$

```text
function validate_gestalt_grouping(d_intra, d_inter, proximity_ratio = 2.0):
  assert d_inter >= proximity_ratio * d_intra
  return d_inter / d_intra
```

## Grounded References & Standards
- **Max Wertheimer (1923)**, *Laws of Organization in Perceptual Forms*.
- **Stephen Palmer (1999)**, *Vision Science: Photons to Phenomenology*.
