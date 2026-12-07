# UI Recipe: Multi-Step Onboarding Wizard

`@references/04-page-and-asset-production/ui-recipes/multi-step-onboarding-wizard(step_count=4, allow_back=true, hitbox_dp=44)`

## Intent & Definition
Breaks complex account or workspace setup into 3–5 sequential steps with a visible progress indicator and per-step validation.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `step_count` | count | $3$–$6$ | `4` | Total number of sequential wizard steps |
| `allow_back` | boolean | `true`/`false` | `true` | Permits returning to previous steps without data loss |
| `hitbox_dp` | dp | $44$–$56$ | `44` | Minimum height for Next/Back action buttons |

## Formula & Procedural Algorithm
$$ \text{progress} = \frac{\text{current\_step}}{\text{step\_count}}, \quad \text{step\_count} \in [3, 6] $$

```text
function advance_wizard(state, step_idx):
  if validate_step(state, step_idx):
    state.current_step = min(step_idx + 1, state.step_count)
    update_stepper_indicator(state.current_step, state.step_count)
```

## Grounded References & Standards
- **Baymard Institute**, *Multi-Step Form & Checkout UX Benchmarks*.
- **Nielsen Norman Group (NN/g)**, *Progress Indicators & Wizards*.
