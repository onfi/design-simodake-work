# The Everyman (Brand Archetype)

`@references/01-inception-and-strategy/brand-archetypes/everyman(approachability=0.90, jargon_cap=0.05)`

## Intent & Definition
Embodies belonging, egalitarianism, practical reliability, and down-to-earth warmth. Choose `Everyman` for everyday utilities, community platforms, mass-market retail, and civic tools. Do not choose `Everyman` for ultra-luxury or exclusive status products.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `approachability` | ratio | $[0.60, 1.00]$ | `0.90` | Plain-language clarity and inclusive visual familiarity |
| `jargon_cap` | ratio | $[0.00, 0.15]$ | `0.05` | Maximum allowed domain-jargon density in primary copy |

## Formula & Procedural Algorithm
Tone vector and readability bound:
$$\vec{T}_{\text{Everyman}} = (-0.50,\ -0.20,\ +0.30,\ +0.40), \quad \text{FleschEase} \ge 65$$

```text
function apply_everyman_archetype(approachability, jargon_cap):
  tone = (-0.50, -0.20, 0.30, 0.40)
  return { tone_vector: tone, max_jargon_ratio: jargon_cap, target_flesch: 65 + 15 * approachability }
```

## Grounded References & Standards
- **Margaret Mark & Carol S. Pearson (2001)**, *The Hero and the Outlaw* — Belonging & Enjoyment quadrant (*The Regular Guy/Gal / Everyman*).
- **Nielsen Norman Group (2016)**, *The Four Dimensions of Tone of Voice*.
