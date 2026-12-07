# UI Recipe: Error 404 & Recovery Page

`@references/04-page-and-asset-production/ui-recipes/error-404-and-recovery-page(max_actions=2, include_search=true, hitbox_dp=48)`

## Intent & Definition
Turns dead-end 404 or error states into constructive recovery pages with plain-language explanation, search, and primary navigation back.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `max_actions` | count | $1$–$2$ | `2` | Primary recovery buttons (e.g., Home, Status/Support) |
| `include_search` | boolean | `true`/`false` | `true` | Provides an inline search box to locate moved content |
| `hitbox_dp` | dp | $44$–$56$ | `48` | Minimum height of recovery action buttons |

## Formula & Procedural Algorithm
$$ \text{recovery\_paths} = \{\text{Home}, \text{Search}, \text{Back}\} $$

```text
function render_404_recovery(requested_path):
  draw_error_code("404")
  draw_plain_message("We could not find " + sanitize(requested_path))
  draw_search_box(placeholder = "Search documentation or pages")
  draw_primary_cta("Return home", min_h = 48)
```

## Grounded References & Standards
- **Nielsen Norman Group (NN/g)**, *Error Message Guidelines & 404 Recovery*.
- **W3C WCAG 2.2**, *Clear Error Suggestions (3.3.3)*.
