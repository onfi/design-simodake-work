# Tone & Copy: 5 Tone Archetypes

`@references/03-detailed-style-definition/tone-and-copy/tone-archetypes(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition
Map Phase 1's 4-Axis Tone Vector $(\text{Formal}, \text{Serious}, \text{Technical}, \text{Bold}) \in [1, 5]^4$ to a consistent lexical posture:

| Tone Archetype | Tone Vector | Lexical & Syntactic Rules |
| :--- | :--- | :--- |
| **Authoritative / Institutional** | $(5, 5, 3, 4)$ | Declarative active voice, zero exclamation marks, evidence-backed claims |
| **Technical-Direct** | $(3, 3, 5, 3)$ | Exact parameter names, concise imperatives, zero marketing fluff |
| **Conversational / Collaborative** | $(2, 2, 2, 3)$ | Second-person ("you"), contractions allowed, warm plain-language verbs |
| **Minimal / Poetic** | $(4, 3, 1, 2)$ | Sparse rhythm, sensory nouns, short 3–6 word headlines |
| **Playful / Irreverent** | $(1, 1, 2, 4)$ | Wit in microcopy/empty states while keeping core CTAs crystal clear |

- **Register Invariant**: Lock formality (e.g., Japanese *Desu/Masu* vs. *Da/De-aru*) globally across all pages; never mix registers.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function validate_tone_consistency(blocks, target_register):
  for b in blocks:
    assert b.register == target_register   // e.g., never mix Desu/Masu with Da/De-aru
  return true
```

## Grounded References & Standards
- **Nielsen Norman Group (NN/g)**, *The Four Dimensions of Tone of Voice*.
- **Mark & Pearson (2001)**, *The Hero and the Outlaw* (archetypal voice alignment).
