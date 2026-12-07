# Tone & Copy: Hero Headline Value-Prop Formulas

`@references/03-detailed-style-definition/tone-and-copy/hero-headline-value-prop-formulas(max_words=9, subhead_max_words=22, reading_grade=8)`

## Intent & Definition
- Structured above-the-fold headline and subheadline formulas that communicate concrete user outcome, target audience, and differentiation within a $3$-second first-impression scan.
- Avoids vague hype adjectives in favor of verifiable capability + measurable benefit.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `max_words` | words | $4$–$12$ | `9` | Maximum word count for primary H1 headline |
| `subhead_max_words` | words | $12$–$30$ | `22` | Maximum word count for supporting subheadline |
| `reading_grade` | Flesch-Kincaid | $6$–$10$ | `8` | Target readability grade level |

## Formula & Procedural Algorithm
Headline clarity score $C_{\text{hero}}$ rewards brevity and concrete verb-object structure:
$$C_{\text{hero}} = \frac{N_{\text{concrete}}}{N_{\text{words}}} \cdot \mathbb{I}[N_{\text{words}} \le 9] \cdot \mathbb{I}[\text{has\_verb}(H_1)]$$

```text
function compose_hero_copy(outcome, audience, mechanism, max_w = 9):
  h1 = format_outcome_headline(outcome, mechanism)
  assert word_count(h1) <= max_w
  sub = format_subhead(audience, proof_point, max_words = 22)
  return (h1, sub)
```

## Grounded References & Standards
- **Nielsen Norman Group**, *How Users Read on the Web* (3-second value proposition clarity).
- **Rudolf Flesch**, *Flesch-Kincaid Readability Tests*.
