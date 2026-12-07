# UI Recipe: Waitlist & Newsletter Capture

`@references/04-page-and-asset-production/ui-recipes/waitlist-and-newsletter-capture(single_field=true, hitbox_dp=48, feedback_ms=200)`

## Intent & Definition
Minimizes signup friction using a single email input paired with an inline submit button and immediate validation/confirmation feedback.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `single_field` | boolean | `true`/`false` | `true` | Restricts capture to email only to maximize conversion |
| `hitbox_dp` | dp | $44$–$56$ | `48` | Shared height of the input field and submit button |
| `feedback_ms` | ms | $100$–$300$ | `200` | Transition time to inline confirmation state |

## Formula & Procedural Algorithm
$$ H_{\text{input}} = H_{\text{button}} \ge 48\text{ dp} $$

```text
function submit_waitlist(email):
  if not is_valid_email(email):
    return show_inline_error("Enter a valid email address")
  show_confirmation_state(duration_ms = 200)
```

## Grounded References & Standards
- **Baymard Institute**, *Inline Form Validation & Single-Field Capture*.
- **W3C WCAG 2.2**, *Error Identification (3.3.1)*.
