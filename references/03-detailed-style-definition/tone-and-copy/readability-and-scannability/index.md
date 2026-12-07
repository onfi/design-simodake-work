# Tone & Copy: Readability & Scannability

`@references/03-detailed-style-definition/tone-and-copy/readability-and-scannability(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function audit_scannability(words, sentences, syllables, heading_intervals):
  fkgl = 0.39 * (words / sentences) + 11.8 * (syllables / words) - 15.59
  assert fkgl <= 8.0
  assert all(gap <= 120 for gap in heading_intervals)
  return fkgl
```

## Grounded References & Standards
- **Kincaid, Fishburne, Rogers & Chissom (1975)**, *Flesch–Kincaid Grade Level*.
- **Nielsen Norman Group (NN/g)**, *How Little Do Users Read?* & *F-Shaped Pattern*.
