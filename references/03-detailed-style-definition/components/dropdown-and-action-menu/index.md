# Component: Dropdown and Action Menu

`@references/03-detailed-style-definition/components/dropdown-and-action-menu(item_height_dp=40, min_width_px=180, max_items=10)`

## Intent & Definition
- Floating action menu triggered by a button (`aria-haspopup="menu"`), distinct from form `<select>`: groups contextual commands, destructive actions (separated by a divider), and optional keyboard shortcuts.
- Supports `ArrowUp`/`ArrowDown` roving focus, `Esc` dismissal, and viewport-edge collision flipping.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `item_height_dp` | dp | $36$–$44$ | `40` | Menu item row height |
| `min_width_px` | px | $160$–$240$ | `180` | Minimum floating menu width |
| `max_items` | count | $4$–$12$ | `10` | Maximum items before grouping/submenus |

## Formula & Procedural Algorithm
Menu bounding height $H_{\text{menu}}$ accommodates $N_{\text{items}}$ and $N_{\text{dividers}}$ cleanly within viewport:
$$H_{\text{menu}} = N_{\text{items}} \cdot H_{\text{item}} + N_{\text{dividers}} \cdot 9 + 2 P_y$$

```text
function render_action_menu(trigger_btn, items, is_open):
  draw_button(trigger_btn, aria_haspopup = "menu", aria_expanded = is_open)
  if is_open:
    draw_menu_surface(role = "menu", min_width = 180)
    for item in items:
      if item == "---": draw_divider(role = "separator")
      else: draw_menuitem(item, role = "menuitem", h = 40)
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA APG — Menu Button Pattern* (`role="menu"`, `role="menuitem"`).
- **W3C**, *WCAG 2.2 SC 2.1.1 Keyboard*.
