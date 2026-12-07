# Tone & Copy: CTA Action Verb Microcopy

`@references/03-detailed-style-definition/tone-and-copy/cta-action-verb-microcopy(max_words=4, friction_reducer=true)`

## Intent & Definition
- High-clarity button and link microcopy pairing a specific action verb with the immediate next-step object (e.g., "Create workspace", "Download PDF spec") plus optional zero-risk reassurance below.
- Eliminates ambiguous generic labels ("Submit", "Click here", "OK") that increase hesitation.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `max_words` | words | $2$–$5$ | `4` | Maximum words inside CTA button label |
| `friction_reducer` | boolean | `true`, `false` | `true` | Include 1-line reassurance caption (e.g., "No card required") |

## Formula & Procedural Algorithm
Action specificity $S_{\text{cta}}$ requires a leading imperative verb $V_{\text{imp}}$ and concrete noun $O_{\text{target}}$:
$$S_{\text{cta}} = \mathbb{I}[\text{starts\_with\_verb}(L)] \cdot \mathbb{I}[2 \le |L_{\text{words}}| \le 4]$$

```text
function format_cta_copy(verb, target_noun, reassurance = null):
  label = verb + " " + target_noun
  assert 2 <= word_count(label) <= 4
  assert label not in {"Submit", "Click here", "OK"}
  return (label, reassurance)
```

## Grounded References & Standards
- **Baymard Institute**, *Checkout & CTA Microcopy Guidelines*.
- **W3C**, *WCAG 2.2 SC 2.4.4 Link Purpose (In Context)*.
