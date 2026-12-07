# Tone & Copy: UX Microcopy & Error Recovery

`@references/03-detailed-style-definition/tone-and-copy/ux-microcopy-and-errors(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition
- **CTA Invariant**: Reject generic labels (`OK`, `Submit`, `Yes`); require `Verb + Specific Object`.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function format_ux_error(field_name, reason, example_format):
  return f"{field_name} is invalid: {reason}. Enter {example_format}."
```

## Grounded References & Standards
- **GOV.UK Design System**, *Error Messages & Button Naming Patterns*.
- **Nielsen Norman Group (NN/g)**, *Error Message Guidelines* (Heuristic #9).
