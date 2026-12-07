# Tone & Copy: Empty State and Zero-Data Copy

`@references/03-detailed-style-definition/tone-and-copy/empty-state-and-zero-data-copy(include_primary_action=true, max_lines=3)`

## Intent & Definition
- Constructive zero-data, first-run, and no-search-results messaging that explains *why* the view is empty and provides an immediate single-click path forward.
- Distinguishes between first-time onboarding empty states, cleared-inbox celebrations, and filter-mismatch resets.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `include_primary_action` | boolean | `true`, `false` | `true` | Provide direct creation or filter-reset CTA |
| `max_lines` | lines | $2$–$4$ | `3` | Maximum body explanation lines |

## Formula & Procedural Algorithm
Empty state completeness requires state explanation $E$, next-step hint $H$, and recovery/creation action $A$:
$$Q_{\text{empty}} = \mathbb{I}[E \neq \emptyset] \cdot \mathbb{I}[H \neq \emptyset] \cdot \mathbb{I}[A \neq \emptyset]$$

```text
function render_empty_state_copy(kind, entity_name):
  if kind == "first_run":
    return ("No " + entity_name + " yet", "Create your first item to get started.", "Create " + entity_name)
  elif kind == "no_results":
    return ("No matching results", "Try broadening your filters or search query.", "Reset filters")
```

## Grounded References & Standards
- **Nielsen Norman Group**, *Designing Empty States in Complex Applications*.
- **W3C**, *WCAG 2.2 SC 3.3.3 Error Suggestion* (constructive recovery guidance).
