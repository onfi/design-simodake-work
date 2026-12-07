# Tone & Copy: Onboarding Progressive Guidance

`@references/03-detailed-style-definition/tone-and-copy/onboarding-progressive-guidance(steps_count=3, skip_always_visible=true)`

## Intent & Definition
- Progressive disclosure copy for first-run checklists, coachmarks, and multi-step setup flows that respects user agency and minimizes cognitive load.
- Keeps each step focused on a single concrete action with an always-available skip/dismiss option.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `steps_count` | count | $2$–$5$ | `3` | Initial onboarding checklist step count |
| `skip_always_visible` | boolean | `true`, `false` | `true` | Never trap user in mandatory walkthroughs |

## Formula & Procedural Algorithm
Cognitive load per onboarding step $L_{\text{step}}$ stays bounded by limiting words and choices per step:
$$L_{\text{step}} = w_{\text{words}} \le 25, \quad N_{\text{actions}} \le 2 \text{ (Primary + Skip)}$$

```text
function render_onboarding_step(step_idx, total_steps, title, hint):
  assert total_steps <= 5
  draw_progress_label("Step " + step_idx + " of " + total_steps)
  draw_concise_instruction(title, hint, max_words = 25)
  draw_actions(primary = "Continue", secondary = "Skip for now")
```

## Grounded References & Standards
- **John Sweller (1988)**, *Cognitive Load Theory*.
- **Nielsen Norman Group**, *Progressive Disclosure & Onboarding UX*.
