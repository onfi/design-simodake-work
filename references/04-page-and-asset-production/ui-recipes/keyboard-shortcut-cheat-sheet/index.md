# UI Recipe: Keyboard Shortcut Cheat Sheet

`@references/04-page-and-asset-production/ui-recipes/keyboard-shortcut-cheat-sheet(columns=2, max_groups=6, keycap_h_dp=24)`

## Intent & Definition
Displays application keyboard shortcuts grouped by context in a scannable modal or reference panel with styled keycap badges.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `columns` | count | $1$–$3$ | `2` | Number of shortcut group columns |
| `max_groups` | count | $2$–$8$ | `6` | Maximum shortcut categories per view |
| `keycap_h_dp` | dp | $20$–$28$ | `24` | Height of each rendered keycap token |

## Formula & Procedural Algorithm
$$ W_{\text{keycap}} = \max(24\text{ dp}, \text{text\_w} + 12\text{ dp}) $$

```text
function render_shortcut_sheet(groups, columns = 2):
  for group in groups:
    draw_group_title(group.name)
    for sc in group.shortcuts:
      draw_shortcut_row(sc.label, [render_keycap(k, h = 24) for k in sc.keys])
```

## Grounded References & Standards
- **W3C WAI-ARIA**, *Dialog Pattern & Escape-to-Close*.
- **Nielsen Norman Group (NN/g)**, *Discoverable Keyboard Shortcuts*.
