# Component: Toast, Snackbar, and Inline Alert

`@references/03-detailed-style-definition/components/toast-snackbar-and-inline-alert(auto_dismiss_ms=4000, max_stacked=3, corner=bottom_right)`

## Intent & Definition
- Non-blocking transient feedback (toasts/snackbars) and persistent contextual status banners (inline alerts) for success, warning, error, and informational states.
- Never relies on color alone: pairs semantic hue with an explicit status icon and concise action/dismiss controls.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `auto_dismiss_ms` | ms | $3000$–$6000$ | `4000` | Toast auto-hide duration (paused on hover/focus) |
| `max_stacked` | count | $1$–$4$ | `3` | Maximum simultaneous visible toasts |
| `corner` | enum | `top_right`, `bottom_right`, `bottom_center` | `bottom_right` | Viewport anchor corner for toast stack |

## Formula & Procedural Algorithm
Stacked toast vertical offset $y_k$ for index $k \in [0, N_{\max}-1]$ accumulates height and gap:
$$y_k = y_{\text{margin}} + \sum_{j=0}^{k-1} (H_j + G_{\text{stack}})$$

```text
function show_toast(severity, message, action = null, duration = 4000):
  role = "alert" if severity == "error" else "status"
  draw_toast(icon = icon_for(severity), text = message, action = action, role = role)
  if severity != "error" and not is_hovered_or_focused():
    schedule_dismiss(duration)
```

## Grounded References & Standards
- **W3C**, *WCAG 2.2 SC 4.1.3 Status Messages* (`role="status"` / `role="alert"`).
- **W3C**, *WCAG 2.2 SC 1.4.1 Use of Color* (icon + text alongside semantic hue).
