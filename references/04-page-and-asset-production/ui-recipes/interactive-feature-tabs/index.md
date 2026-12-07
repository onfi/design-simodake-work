# UI Recipe: Interactive Feature Tabs

`@references/04-page-and-asset-production/ui-recipes/interactive-feature-tabs(tab_count=4, hitbox_dp=44, transition_ms=180)`

## Intent & Definition
Switches between 3–5 product capabilities using an accessible tablist paired with a synchronized visual preview pane.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `tab_count` | count | $2$–$5$ | `4` | Number of selectable feature tabs |
| `hitbox_dp` | dp | $44$–$56$ | `44` | Minimum touch target height for each tab trigger |
| `transition_ms` | ms | $120$–$250$ | `180` | Crossfade duration between preview panels |

## Formula & Procedural Algorithm
$$ \text{hitbox} \ge 44\text{ dp}, \quad t_{\text{fade}} \in [120, 250]\text{ ms} $$

```text
function handle_tab_select(tabs, active_idx):
  for i, tab in enumerate(tabs):
    tab.aria_selected = (i == active_idx)
    tab.panel.visible = (i == active_idx)
  crossfade_panel(tabs[active_idx].panel, duration_ms = 180)
```

## Grounded References & Standards
- **W3C WAI-ARIA Authoring Practices**, *Tabs Pattern (Keyboard & Focus Management)*.
- **Hick–Hyman Law**, *Choice Bound ($n \le 5$) for Rapid Scanning*.
