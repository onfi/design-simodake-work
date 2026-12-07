# Schmidhuber Compression Progress

`@references/00-aesthetics/schmidhuber-compression-progress(meaning_layers=2, min_compression_gain=0.25)`

## Intent & Definition
Defines subjective beauty and "aha" interestingness as **compression progress**—the moment an observer discovers a hidden pattern, negative-space metaphor, or unifying rule that compresses seemingly rich detail into a single insight. Use this to craft marks and layouts with intentional figure-ground duality rather than literal, flat illustrations.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `meaning_layers` | integer | `1`–`3` | `2` | Number of semantic layers unified in one form (e.g., letter + symbol) |
| `min_compression_gain` | ratio | $[0.15, 0.60]$ | `0.25` | Minimum structural reuse / negative-space compression gain |

## Formula & Procedural Algorithm
Compression progress as the time derivative of saved description length:
$$P_{\text{comp}}(t) = -\frac{d}{dt}\,L_{\text{desc}}(D \mid M(t)) > 0$$

```text
function evaluate_compression_progress(raw_elements, unified_silhouette):
  l_raw = description_length(raw_elements)
  l_unified = description_length(unified_silhouette)
  gain = (l_raw - l_unified) / max(1, l_raw)
  assert gain >= 0.25
  return gain
```

## Grounded References & Standards
- **Jürgen Schmidhuber (2008/2009)**, *Driven by Compression Progress: A Simple Principle Explains Essential Aspects of Subjective Beauty, Novelty, Surprise, Interestingness, Attention, Curiosity, Creativity, Art, Science, Music, Jokes*.
