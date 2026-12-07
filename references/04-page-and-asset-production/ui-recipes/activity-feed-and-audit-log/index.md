# UI Recipe: Activity Feed & Audit Log

`@references/04-page-and-asset-production/ui-recipes/activity-feed-and-audit-log(row_h_dp=52, relative_time=true, page_size=25)`

## Intent & Definition
Displays chronological system or user events with actor avatars, action verbs, target links, and relative timestamps with exact hover tooltips.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `row_h_dp` | dp | $44$–$64$ | `52` | Minimum height of each log entry row |
| `relative_time` | boolean | `true`/`false` | `true` | Shows relative time with ISO timestamp on hover |
| `page_size` | count | $15$–$50$ | `25` | Number of events loaded per page or scroll batch |

## Formula & Procedural Algorithm
$$ H_{\text{feed}} = \min(N, \text{page\_size}) \cdot \text{row\_h\_dp} $$

```text
function render_audit_log(events, page_size = 25):
  for ev in events[:page_size]:
    draw_actor_avatar(ev.actor)
    draw_event_summary(ev.actor.name, ev.verb, ev.target)
    draw_timestamp(relative(ev.ts), tooltip = iso8601(ev.ts))
```

## Grounded References & Standards
- **Nielsen Norman Group (NN/g)**, *Activity Streams & Timestamp Formatting*.
- **W3C WCAG 2.2**, *Consistent Table/List Semantics*.
