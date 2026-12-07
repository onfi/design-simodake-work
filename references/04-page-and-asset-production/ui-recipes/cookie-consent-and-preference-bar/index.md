# UI Recipe: Cookie Consent & Preference Bar

`@references/04-page-and-asset-production/ui-recipes/cookie-consent-and-preference-bar(max_actions=3, hitbox_dp=44, equal_prominence=true)`

## Intent & Definition
Displays privacy consent choices with equal visual prominence for Accept and Reject actions, plus a granular preferences trigger.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `max_actions` | count | $2$–$3$ | `3` | Accept, Reject, and Manage Preferences |
| `hitbox_dp` | dp | $44$–$52$ | `44` | Minimum height of each consent button |
| `equal_prominence` | boolean | `true` | `true` | Ensures Accept and Reject share equal visual weight |

## Formula & Procedural Algorithm
$$ \text{weight}(\text{Accept}) = \text{weight}(\text{Reject}), \quad \text{hitbox} \ge 44\text{ dp} $$

```text
function render_consent_bar(policy_text):
  draw_banner_copy(policy_text)
  draw_button("Reject non-essential", style = "secondary", min_h = 44)
  draw_button("Manage preferences", style = "ghost", min_h = 44)
  draw_button("Accept all", style = "secondary", min_h = 44)
```

## Grounded References & Standards
- **GDPR / ePrivacy Guidelines**, *Equal Prominence for Consent & Refusal*.
- **W3C WCAG 2.2**, *Focus Order & Non-Blocking Banner Placement*.
