# The Lover (Brand Archetype)

`@references/01-inception-and-strategy/brand-archetypes/lover(sensuality=0.85, editorial_grace=0.80)`

## Intent & Definition
Embodies intimacy, aesthetic beauty, passion, and sensory pleasure. Choose `Lover` for fashion, hospitality, fragrance, fine dining, and bespoke lifestyle brands. Do not choose `Lover` for cold technical dashboards or utilitarian developer CLIs.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `sensuality` | ratio | $[0.50, 1.00]$ | `0.85` | Richness of photography, texture, and warm/deep palette |
| `editorial_grace` | ratio | $[0.50, 1.00]$ | `0.80` | High-contrast serif display typography and generous breathing room |

## Formula & Procedural Algorithm
Tone vector and editorial display ratio:
$$\vec{T}_{\text{Lover}} = (+0.30,\ -0.10,\ -0.60,\ +0.50), \quad \frac{f_{\text{display}}}{f_{\text{body}}} \ge 2.5$$

```text
function apply_lover_archetype(sensuality, editorial_grace):
  tone = (0.30, -0.10, -0.60, 0.50)
  return { tone_vector: tone, display_body_ratio: 2.5 + editorial_grace, texture_richness: sensuality }
```

## Grounded References & Standards
- **Margaret Mark & Carol S. Pearson (2001)**, *The Hero and the Outlaw* — Belonging & Enjoyment quadrant (*The Lover*).
