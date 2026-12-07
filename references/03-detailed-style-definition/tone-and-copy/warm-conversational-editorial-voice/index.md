# Tone & Copy: Warm Conversational Editorial Voice

`@references/03-detailed-style-definition/tone-and-copy/warm-conversational-editorial-voice(person=second, sentence_avg_words=14)`

## Intent & Definition
- Human-centric, approachable editorial voice using active second-person ("you"), natural cadence, and empathetic clarity without crossing into forced slang.
- Ideal for consumer wellness, education, creative tools, and independent craft brands.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `person` | enum | `first_plural`, `second` | `second` | Primary grammatical perspective |
| `sentence_avg_words` | words | $10$–$18$ | `14` | Target mean sentence length for natural rhythm |

## Formula & Procedural Algorithm
Sentence rhythm variance $\sigma_L$ mixes short punchy sentences with medium explanatory ones:
$$\bar{L}_{\text{sent}} \approx 14\text{ words}, \quad \sigma_L \ge 4\text{ words}$$

```text
function check_editorial_cadence(sentences):
  avg_len = mean(word_count(s) for s in sentences)
  std_len = stddev(word_count(s) for s in sentences)
  assert 10 <= avg_len <= 18 and std_len >= 4
  return true
```

## Grounded References & Standards
- **Kristina Halvorson**, *Content Strategy for the Web*.
- **Plain Language Action and Information Network (PLAIN)**, *Federal Plain Language Guidelines*.
