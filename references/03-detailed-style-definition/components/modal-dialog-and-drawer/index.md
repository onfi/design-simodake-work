# Component: Modal Dialog and Drawer

`@references/03-detailed-style-definition/components/modal-dialog-and-drawer(backdrop_alpha=0.55, max_width_px=560, drawer_width_px=420)`

## Intent & Definition
- Interruptive focused overlays: centered modal dialogs for critical confirmations/short forms, and edge-anchored drawers (sheets) for secondary inspection or filter panels.
- Enforces strict focus trapping, `Esc` and backdrop dismissal (unless destructive lock), and scroll-lock on the underlying document.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `backdrop_alpha` | ratio | $0.40$–$0.75$ | `0.55` | Dimming scrim opacity behind overlay |
| `max_width_px` | px | $400$–$720$ | `560` | Centered modal dialog max width |
| `drawer_width_px` | px | $320$–$540$ | `420` | Side-anchored drawer panel width |

## Formula & Procedural Algorithm
Overlay elevation $z_{\text{overlay}}$ sits above sticky chrome, while viewport padding preserves breathing room:
$$W_{\text{dialog}} = \min\left(W_{\text{max}},\; W_{\text{viewport}} - 32\text{ px}\right), \quad H_{\text{body}} \le 0.75 \cdot H_{\text{viewport}}$$

```text
function open_overlay(kind, title, content, backdrop = 0.55):
  save_previous_focus()
  lock_body_scroll()
  draw_scrim(alpha = backdrop)
  draw_surface(role = "dialog", aria_modal = true, aria_labelledby = title.id)
  trap_focus_within_dialog()
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA APG — Dialog (Modal) Pattern* (`aria-modal="true"`, focus trap, `Esc`).
- **W3C**, *HTML `<dialog>` Element Specification*.
