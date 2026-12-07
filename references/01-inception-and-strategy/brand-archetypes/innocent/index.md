# The Innocent (Brand Archetype)

`@references/01-inception-and-strategy/brand-archetypes/innocent(purity_bias=0.85, warmth=0.80)`

## Intent & Definition
Embodies optimism, simplicity, safety, and nostalgic purity. Choose `Innocent` for wellness, organic food, family care, or consumer products whose core promise is an uncomplicated, trustworthy return to essentials. Do not choose `Innocent` for disruptive challenger brands or high-stakes enterprise security.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `purity_bias` | ratio | $[0.60, 1.00]$ | `0.85` | Whitespace ratio and low-saturation pastel/lightness bias |
| `warmth` | ratio | $[0.50, 1.00]$ | `0.80` | Warmth of tone and rounded corner softness |

## Formula & Procedural Algorithm
Tone vector mapping in 4-axis space $(\text{Formal}, \text{Serious}, \text{MatterOfFact}, \text{Respectful}) \in [-1, 1]^4$:
$$\vec{T}_{\text{Innocent}} = (-0.30,\ -0.40,\ -0.20,\ +0.60), \quad L_{\text{surface}} \ge 94$$

```text
function apply_innocent_archetype(purity_bias, warmth):
  tone = (-0.30, -0.40, -0.20, 0.60)
  whitespace_target = 0.35 + 0.25 * purity_bias
  return { tone_vector: tone, min_whitespace: whitespace_target, corner_softness: warmth }
```

## Grounded References & Standards
- **Margaret Mark & Carol S. Pearson (2001)**, *The Hero and the Outlaw* — Independence & Fulfillment quadrant (*The Innocent*).
- **Nielsen Norman Group (2016)**, *The Four Dimensions of Tone of Voice*.
