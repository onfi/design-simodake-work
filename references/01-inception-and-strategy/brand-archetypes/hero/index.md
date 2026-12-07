# The Hero (Brand Archetype)

`@references/01-inception-and-strategy/brand-archetypes/hero(intensity=0.85, contrast_bias=0.90)`

## Intent & Definition
Embodies courage, mastery, decisive action, and overcoming obstacles. Choose `Hero` for athletic performance, productivity accelerators, developer tooling, and mission-critical platforms. Do not choose `Hero` for passive relaxation or gentle healthcare experiences.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `intensity` | ratio | $[0.50, 1.00]$ | `0.85` | Kinetic energy and assertive verb strength |
| `contrast_bias` | ratio | $[0.70, 1.00]$ | `0.90` | High-contrast typographic and color polarity |

## Formula & Procedural Algorithm
Tone vector and contrast floor:
$$\vec{T}_{\text{Hero}} = (+0.20,\ +0.60,\ +0.40,\ +0.30), \quad |L^c|_{\text{hero}} \ge 90$$

```text
function apply_hero_archetype(intensity, contrast_bias):
  tone = (0.20, 0.60, 0.40, 0.30)
  return { tone_vector: tone, min_apca_lc: 75 + 25 * contrast_bias, cta_assertiveness: intensity }
```

## Grounded References & Standards
- **Margaret Mark & Carol S. Pearson (2001)**, *The Hero and the Outlaw* — Mastery & Risk quadrant (*The Hero*).
