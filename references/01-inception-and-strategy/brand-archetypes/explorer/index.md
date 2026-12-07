# The Explorer (Brand Archetype)

`@references/01-inception-and-strategy/brand-archetypes/explorer(autonomy=0.85, horizon_scale=0.80)`

## Intent & Definition
Embodies discovery, freedom, self-reliance, and authentic experience. Choose `Explorer` for outdoor gear, travel platforms, open-source ecosystems, and independent research tools. Do not choose `Explorer` for rigid, heavily gated corporate workflows.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `autonomy` | ratio | $[0.50, 1.00]$ | `0.85` | Open-ended navigation and non-prescriptive user journeys |
| `horizon_scale` | ratio | $[0.50, 1.00]$ | `0.80` | Wide-aspect imagery and expansive spatial framing |

## Formula & Procedural Algorithm
Tone vector and aspect-ratio bias:
$$\vec{T}_{\text{Explorer}} = (-0.20,\ +0.10,\ +0.20,\ +0.20), \quad \text{aspect} \ge 16:9$$

```text
function apply_explorer_archetype(autonomy, horizon_scale):
  tone = (-0.20, 0.10, 0.20, 0.20)
  return { tone_vector: tone, open_nav_score: autonomy, wide_frame_bias: horizon_scale }
```

## Grounded References & Standards
- **Margaret Mark & Carol S. Pearson (2001)**, *The Hero and the Outlaw* — Independence & Fulfillment quadrant (*The Explorer*).
