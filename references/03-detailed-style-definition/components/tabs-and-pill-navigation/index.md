# Component: Tabs and Pill Navigation

`@references/03-detailed-style-definition/components/tabs-and-pill-navigation(tab_height_dp=40, indicator_px=2, max_tabs=6)`

## Intent & Definition
- In-page view switcher organizing related panels without full-page navigation, rendered either as underline tabs or contained pill tabs.
- Enforces single-row horizontal scroll on narrow viewports and roving `tabindex` arrow-key traversal.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `tab_height_dp` | dp | $36$–$48$ | `40` | Interactive tab button height |
| `indicator_px` | px | $2$–$3$ | `2` | Active underline indicator thickness |
| `max_tabs` | count | $2$–$7$ | `6` | Recommended maximum visible tabs |

## Formula & Procedural Algorithm
Active indicator translation $x_{\text{ind}}$ and width $w_{\text{ind}}$ interpolate between tab bounding boxes:
$$x_{\text{ind}}(t) = x_0 + (x_1 - x_0) \cdot \text{ease}(t), \quad w_{\text{ind}}(t) = w_0 + (w_1 - w_0) \cdot \text{ease}(t)$$

```text
function render_tabs(tabs, active_idx, variant = "underline"):
  draw_tablist(role = "tablist", overflow_x = "auto")
  for i, tab in enumerate(tabs):
    selected = (i == active_idx)
    draw_tab(tab.label, aria_selected = selected, tabindex = (0 if selected else -1))
  draw_active_indicator(tabs[active_idx].bounds, height = 2)
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA APG — Tabs Pattern* (automatic/manual activation + roving `tabindex`).
- **W3C**, *WCAG 2.2 SC 2.4.7 Focus Visible*.
