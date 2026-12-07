# The Sage (Brand Archetype)

`@references/01-inception-and-strategy/brand-archetypes/sage(rigor=0.90, density=0.75)`

## Intent & Definition
Embodies truth, analytical rigor, clarity, and objective knowledge. Choose `Sage` for research platforms, documentation, journalism, data analytics, and educational institutions. Do not choose `Sage` for impulse-driven entertainment or hype-led marketing.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rigor` | ratio | $[0.70, 1.00]$ | `0.90` | Evidence-backed copy, citations, and structured hierarchy |
| `density` | ratio | $[0.40, 0.90]$ | `0.75` | Information density and scannable typographic indexing |

## Formula & Procedural Algorithm
Tone vector and objective hierarchy:
$$\vec{T}_{\text{Sage}} = (+0.50,\ +0.60,\ +0.85,\ +0.50), \quad W_{\text{measure}} \in [55, 65]\text{ ch}$$

```text
function apply_sage_archetype(rigor, density):
  tone = (0.50, 0.60, 0.85, 0.50)
  return { tone_vector: tone, citation_rigor: rigor, info_density: density }
```

## Grounded References & Standards
- **Margaret Mark & Carol S. Pearson (2001)**, *The Hero and the Outlaw* — Independence & Fulfillment quadrant (*The Sage*).
