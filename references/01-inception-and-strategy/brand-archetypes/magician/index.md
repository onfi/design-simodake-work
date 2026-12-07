# The Magician (Brand Archetype)

`@references/01-inception-and-strategy/brand-archetypes/magician(wonder=0.85, depth_contrast=0.80)`

## Intent & Definition
Embodies transformation, visionary insight, and making the complex feel effortless. Choose `Magician` for AI/automation products, spatial computing, biotech, and transformative experiences. Do not choose `Magician` for mundane compliance forms where predictability is paramount.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `wonder` | ratio | $[0.50, 1.00]$ | `0.85` | Luminous accents, fluid transitions, and reveal choreography |
| `depth_contrast` | ratio | $[0.50, 1.00]$ | `0.80` | Dark-first or high-depth atmospheric layering |

## Formula & Procedural Algorithm
Tone vector and luminous contrast:
$$\vec{T}_{\text{Magician}} = (+0.10,\ +0.30,\ -0.50,\ +0.40), \quad L_{\text{bg}} \le 15 \text{ (dark mode)}$$

```text
function apply_magician_archetype(wonder, depth_contrast):
  tone = (0.10, 0.30, -0.50, 0.40)
  return { tone_vector: tone, transition_fluidity: wonder, dark_depth_bias: depth_contrast }
```

## Grounded References & Standards
- **Margaret Mark & Carol S. Pearson (2001)**, *The Hero and the Outlaw* — Mastery & Risk quadrant (*The Magician*).
