# The Creator (Brand Archetype)

`@references/01-inception-and-strategy/brand-archetypes/creator(craft_precision=0.90, expressiveness=0.85)`

## Intent & Definition
Embodies imagination, originality, craftsmanship, and building enduring artifacts. Choose `Creator` for design tools, creative suites, architecture, and artisanal brands. Do not choose `Creator` for commoditized utility services where speed beats craft.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `craft_precision` | ratio | $[0.60, 1.00]$ | `0.90` | Sub-pixel grid discipline and bespoke typographic detail |
| `expressiveness` | ratio | $[0.50, 1.00]$ | `0.85` | Originality of visual motifs and custom illustration |

## Formula & Procedural Algorithm
Tone vector and craft-to-clarity balance:
$$\vec{T}_{\text{Creator}} = (-0.10,\ +0.20,\ -0.30,\ +0.30), \quad \text{grid\_adherence} \ge 0.90$$

```text
function apply_creator_archetype(craft_precision, expressiveness):
  tone = (-0.10, 0.20, -0.30, 0.30)
  return { tone_vector: tone, grid_adherence: craft_precision, custom_motif_ratio: expressiveness }
```

## Grounded References & Standards
- **Margaret Mark & Carol S. Pearson (2001)**, *The Hero and the Outlaw* — Stability & Control quadrant (*The Creator*).
