# UI Recipe: Settings Panel Section Form

`@references/04-page-and-asset-production/ui-recipes/settings-panel-section-form(label_col_ratio=0.35, max_form_w_dp=720, sticky_save=true)`

## Intent & Definition
Structures application preferences into two-column sections (description left, controls right) with a sticky unsaved-changes action bar.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `label_col_ratio` | ratio | $0.30$–$0.45$ | `0.35` | Width ratio for the section title and description column |
| `max_form_w_dp` | dp | $600$–$840$ | `720` | Maximum width of the form container |
| `sticky_save` | boolean | `true`/`false` | `true` | Pins Save/Discard bar when form state is dirty |

## Formula & Procedural Algorithm
$$ W_{\text{label}} = 0.35 \cdot W_{\text{form}}, \quad W_{\text{controls}} = 0.65 \cdot W_{\text{form}} - g $$

```text
function render_settings_section(section, is_dirty):
  draw_two_col_row(left = [section.title, section.desc], right = section.inputs, ratio = 0.35)
  if is_dirty:
    draw_sticky_save_bar(on_save = save_changes, on_reset = discard_changes)
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (two-column settings layouts).
- **Nielsen Norman Group (NN/g)**, *Settings & Unsaved Changes Feedback*.
