# The Outlaw (Brand Archetype)

`@references/01-inception-and-strategy/brand-archetypes/outlaw(disruption=0.90, edge_sharpness=0.95)`

## Intent & Definition
Embodies rebellion, radical disruption, and breaking industry conventions. Choose `Outlaw` for challenger brands, counter-culture media, and anti-establishment SaaS. Do not choose `Outlaw` for regulated banking, healthcare, or enterprise compliance.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `disruption` | ratio | $[0.60, 1.00]$ | `0.90` | Degree of convention-breaking in layout and copy |
| `edge_sharpness` | ratio | $[0.70, 1.00]$ | `0.95` | Sharpness of corners ($0\text{ px}$ radius) and hard shadows |

## Formula & Procedural Algorithm
Tone vector and sharp-geometry invariant:
$$\vec{T}_{\text{Outlaw}} = (-0.70,\ +0.30,\ -0.10,\ -0.60), \quad r_{\text{corner}} \le 2\text{ px}$$

```text
function apply_outlaw_archetype(disruption, edge_sharpness):
  tone = (-0.70, 0.30, -0.10, -0.60)
  radius = round(4 * (1 - edge_sharpness))
  return { tone_vector: tone, border_radius_px: radius, convention_break: disruption }
```

## Grounded References & Standards
- **Margaret Mark & Carol S. Pearson (2001)**, *The Hero and the Outlaw* — Mastery & Risk quadrant (*The Outlaw*).
