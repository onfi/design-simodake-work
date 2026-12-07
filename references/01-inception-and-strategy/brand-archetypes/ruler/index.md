# The Ruler (Brand Archetype)

`@references/01-inception-and-strategy/brand-archetypes/ruler(authority=0.90, restraint=0.85)`

## Intent & Definition
Embodies leadership, order, prestige, and institutional stability. Choose `Ruler` for enterprise infrastructure, luxury goods, financial institutions, and executive tools. Do not choose `Ruler` for playful youth communities or grassroots counter-culture.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `authority` | ratio | $[0.60, 1.00]$ | `0.90` | Formality of typography, symmetry, and measured copy |
| `restraint` | ratio | $[0.60, 1.00]$ | `0.85` | Chromatic discipline and avoidance of gratuitous ornament |

## Formula & Procedural Algorithm
Tone vector and chromatic restraint:
$$\vec{T}_{\text{Ruler}} = (+0.80,\ +0.70,\ +0.50,\ +0.70), \quad N_{\text{hues}} \le 2$$

```text
function apply_ruler_archetype(authority, restraint):
  tone = (0.80, 0.70, 0.50, 0.70)
  return { tone_vector: tone, symmetry_bias: authority, max_accent_hues: 1 if restraint > 0.8 else 2 }
```

## Grounded References & Standards
- **Margaret Mark & Carol S. Pearson (2001)**, *The Hero and the Outlaw* — Stability & Control quadrant (*The Ruler*).
