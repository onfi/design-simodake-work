# UI Recipe: Notification Center Popover

`@references/04-page-and-asset-production/ui-recipes/notification-center-popover(popover_w_dp=380, max_h_dp=480, unread_dot_dp=8)`

## Intent & Definition
Presents unread and recent notifications in an anchored popover with mark-all-read controls and clear unread indicators.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `popover_w_dp` | dp | $320$–$420$ | `380` | Width of the anchored notification popover |
| `max_h_dp` | dp | $360$–$560$ | `480` | Maximum height before internal scrolling |
| `unread_dot_dp` | dp | $6$–$10$ | `8` | Diameter of the unread status indicator dot |

## Formula & Procedural Algorithm
$$ H_{\text{popover}} = \min(H_{\text{content}}, \text{max\_h\_dp}) $$

```text
function render_notification_popover(items, unread_count):
  draw_popover_header("Notifications", unread_count, action = "Mark all read")
  draw_scrollable_list(items, max_h = 480)
  for item in items:
    draw_notification_row(item, unread_dot = (8 if item.unread else 0))
```

## Grounded References & Standards
- **W3C WAI-ARIA Authoring Practices**, *Popover & Menu Button Focus Management*.
- **Nielsen Norman Group (NN/g)**, *Notification Badges & Unread States*.
