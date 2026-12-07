# UI Recipe: Interactive Code or CLI Preview

`@references/04-page-and-asset-production/ui-recipes/interactive-code-or-cli-preview(max_lines=18, copy_feedback_ms=1500, tab_count=3)`

## Intent & Definition
Displays copyable CLI commands or code snippets with language/runtime tabs, line-length clamping, and instant copy confirmation.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `max_lines` | lines | $8$–$28$ | `18` | Maximum visible lines before internal vertical scroll |
| `copy_feedback_ms` | ms | $1000$–$2500$ | `1500` | Duration of the copied confirmation state |
| `tab_count` | count | $1$–$5$ | `3` | Number of language or package-manager tabs |

## Formula & Procedural Algorithm
$$ H_{\text{viewport}} = \min(L_{\text{code}}, \text{max\_lines}) \cdot \text{line\_height} + 2 p_y $$

```text
function render_code_preview(tabs, active_tab):
  draw_tab_strip(tabs, active_tab)
  draw_copy_button(on_click = copy_to_clipboard, feedback_ms = 1500)
  draw_monospace_viewport(tabs[active_tab].lines, max_lines = 18)
```

## Grounded References & Standards
- **Nielsen Norman Group (NN/g)**, *Developer Documentation & Copy-to-Clipboard Affordances*.
- **W3C WAI-ARIA**, *Live Region Announcements for Copy Confirmation*.
