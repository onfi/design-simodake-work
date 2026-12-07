# UI Recipe: Quick Command Switcher Recipe

`@references/04-page-and-asset-production/ui-recipes/quick-command-switcher-recipe(modal_w_dp=640, max_results=8, row_h_dp=44)`

## Intent & Definition
Provides a keyboard-first `Cmd+K` / `Ctrl+K` command palette with fuzzy matching, grouped actions, and shortcut hints.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `modal_w_dp` | dp | $480$–$720$ | `640` | Fixed width of the command palette dialog |
| `max_results` | count | $5$–$12$ | `8` | Maximum visible results before scrolling |
| `row_h_dp` | dp | $40$–$48$ | `44` | Height of each selectable command row |

## Formula & Procedural Algorithm
$$ H_{\text{list}} = \min(N_{\text{matches}}, \text{max\_results}) \cdot \text{row\_h\_dp} $$

```text
function update_command_palette(query, commands):
  ranked = fuzzy_rank(commands, query)[:8]
  draw_search_input(query, autofocus = true)
  draw_result_list(ranked, row_h = 44, active_idx = 0)
```

## Grounded References & Standards
- **W3C WAI-ARIA Authoring Practices**, *Combobox & Dialog Pattern*.
- **Nielsen Norman Group (NN/g)**, *Keyboard-First Power User Accelerators*.
