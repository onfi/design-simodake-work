# The Jester (Brand Archetype)

`@references/01-inception-and-strategy/brand-archetypes/jester(playfulness=0.90, surprise=0.75)`

## Intent & Definition
Embodies joy, wit, irreverence, and living in the moment. Choose `Jester` for entertainment, social apps, snacks/beverages, and playful consumer brands. Do not choose `Jester` for legal, medical, or crisis-management interfaces.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `playfulness` | ratio | $[0.60, 1.00]$ | `0.90` | Expressive color, bouncy motion, and witty microcopy |
| `surprise` | ratio | $[0.40, 1.00]$ | `0.75` | Delightful micro-interactions and unexpected visual accents |

## Formula & Procedural Algorithm
Tone vector and spring-overshoot allowance:
$$\vec{T}_{\text{Jester}} = (-0.80,\ -0.85,\ -0.50,\ -0.20), \quad \zeta_{\text{spring}} \in [0.55, 0.75]$$

```text
function apply_jester_archetype(playfulness, surprise):
  tone = (-0.80, -0.85, -0.50, -0.20)
  damping = 0.75 - 0.20 * playfulness
  return { tone_vector: tone, spring_damping: damping, delight_density: surprise }
```

## Grounded References & Standards
- **Margaret Mark & Carol S. Pearson (2001)**, *The Hero and the Outlaw* — Belonging & Enjoyment quadrant (*The Jester*).
