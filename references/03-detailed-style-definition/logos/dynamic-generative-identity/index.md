# Logo: Dynamic Generative Identity

`@references/03-detailed-style-definition/logos/dynamic-generative-identity(seed_variants=12, invariant_anchor_ratio=0.65)`

## Intent & Definition
- Parametric mark system whose silhouette or internal geometry mutates deterministically across contexts (data, audio, time, user) while preserving an unmistakable invariant core.
- Balances brand recognition ($65\%$+ invariant structure) with expressive algorithmic variation.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `seed_variants` | count | $4$–$64$ | `12` | Discrete deterministic variations in the system |
| `invariant_anchor_ratio` | ratio | $0.50$–$0.85$ | `0.65` | Fraction of visual mass locked across all variants |

## Formula & Procedural Algorithm
Each variant $M(s)$ combines a fixed invariant skeleton $M_0$ with a bounded perturbation $\Delta M(s)$:
$$M(s) = M_0 \oplus \text{clamp}\big(\Delta M(s),\; -\epsilon,\; +\epsilon\big), \quad \frac{\text{Area}(M_0)}{\text{Area}(M(s))} \ge 0.65$$

```text
function generate_identity_variant(base_skeleton, seed, epsilon = 0.2):
  rng = seeded_prng(seed)
  perturbed = perturb_control_nodes(base_skeleton, rng, max_offset = epsilon)
  assert structural_similarity(base_skeleton, perturbed) >= 0.65
  return perturbed
```

## Grounded References & Standards
- **Casey Reas & Ben Fry**, *Processing: Generative Visual Systems*.
- **Karl Gerstner (1964)**, *Designing Programmes*.
