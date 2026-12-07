# Component Deep-Dive: Forms & Validation

`@references/03-detailed-style-definition/components/forms-and-validation(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function handle_input_event(field, event):
  if event == "blur" or event == "submit":
    field.error = validate(field.value)
  elif event == "input" and field.error != null:
    if validate(field.value) == null: field.error = null   // Clear immediately on fix
```

## Grounded References & Standards
- **Baymard Institute**, *Form & Checkout Usability Benchmarks*.
- **W3C**, *WCAG 2.2 SC 3.3.1 / 3.3.2 / 3.3.3* Error Identification & Suggestion.
