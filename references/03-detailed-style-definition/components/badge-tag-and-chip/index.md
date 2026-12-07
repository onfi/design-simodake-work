# Component: Badge, Tag, and Chip

`@references/03-detailed-style-definition/components/badge-tag-and-chip(height_px=24, max_words=3, removable=false)`

## Intent & Definition
- Compact inline metadata indicators: **Badges** (non-interactive status/count pills), **Tags** (categorical labels), and **Chips** (interactive filter/input tokens with optional remove `×` button).
- Distinguishes interactive chips ($\ge 44\text{ dp}$ hit area when clickable/removable) from static status badges.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `height_px` | px | $20$–$32$ | `24` | Visual pill/tag height |
| `max_words` | words | $1$–$4$ | `3` | Maximum concise label length |
| `removable` | boolean | `true`, `false` | `false` | Include dismiss/remove action button |

## Formula & Procedural Algorithm
Badge contrast pairs muted tinted backgrounds ($L_{\text{bg}} \ge 0.90$ in light mode) with high-contrast ink:
$$|L^c(T_{\text{ink}}, T_{\text{bg}})| \ge 60, \quad P_x = 0.4 \cdot H_{\text{pill}}$$

```text
function render_badge_or_chip(kind, label, severity, removable = false):
  draw_pill(text = label, max_words = 3, apca_min = 60, icon = icon_for(severity))
  if kind == "chip" and removable:
    draw_dismiss_button(aria_label = "Remove " + label, min_hit_dp = 24)
```

## Grounded References & Standards
- **W3C**, *WCAG 2.2 SC 1.4.1 Use of Color* & *SC 2.5.8 Target Size (Minimum)*.
- **W3C**, *WAI-ARIA APG — Button & Listbox Patterns*.
