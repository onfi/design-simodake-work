# Tone & Copy: Persuasion & Narrative Frameworks

`@references/03-detailed-style-definition/tone-and-copy/persuasion-frameworks(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function build_hero_tuple(who, outcome, mechanism, cta_verb, cta_obj):
  headline = f"{outcome}"                          // 6-12 words / <=25 CJK chars
  subheadline = f"For {who}: {mechanism}"          // 15-25 words
  cta = f"{cta_verb} {cta_obj}"                    // Imperative Verb + Object
  return { headline, subheadline, cta, microcopy: "No credit card · 30s setup" }
```

## Grounded References & Standards
- **Nielsen Norman Group (NN/g)**, *Inverted Pyramid & Above-the-Fold Value Proposition*.
- **GOV.UK**, *Content Design* (front-loading key user outcomes).
