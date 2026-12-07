# The Caregiver (Brand Archetype)

`@references/01-inception-and-strategy/brand-archetypes/caregiver(empathy=0.90, clarity=0.90)`

## Intent & Definition
Embodies protection, empathy, service, and steady reassurance. Choose `Caregiver` for healthcare, education, nonprofit, insurance, and accessibility-first civic services. Do not choose `Caregiver` for aggressive competitive or provocative brands.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `empathy` | ratio | $[0.60, 1.00]$ | `0.90` | Supportive microcopy and non-punitive error recovery |
| `clarity` | ratio | $[0.70, 1.00]$ | `0.90` | High-legibility typography and calm, predictable navigation |

## Formula & Procedural Algorithm
Tone vector and accessibility floor:
$$\vec{T}_{\text{Caregiver}} = (+0.10,\ +0.40,\ +0.30,\ +0.85), \quad |L^c|_{\text{body}} \ge 75$$

```text
function apply_caregiver_archetype(empathy, clarity):
  tone = (0.10, 0.40, 0.30, 0.85)
  return { tone_vector: tone, min_apca_lc: 75, supportive_microcopy: empathy }
```

## Grounded References & Standards
- **Margaret Mark & Carol S. Pearson (2001)**, *The Hero and the Outlaw* — Stability & Control quadrant (*The Caregiver*).
