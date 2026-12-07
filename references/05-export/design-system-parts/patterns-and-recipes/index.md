# Design System Part: Patterns & Recipes

`@references/05-export/design-system-parts/patterns-and-recipes(include_responsive_notes=true)`

## Intent & Definition
- Documents multi-component compositions (navigation shells, form validation flows, pricing tables, empty/error recovery) in `patterns.html`.
- Pairs live rendered pattern previews with composition rules and `data-ds-pattern` attributes for LLM reuse.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `include_responsive_notes` | boolean | `true`, `false` | `true` | Document breakpoint/container collapse behavior |

## Formula & Procedural Algorithm
Pattern composition binds $k \ge 2$ atomic components under a shared spatial rhythm $g_{\text{pattern}}$:
$$g_{\text{pattern}} \ge 1.5 \cdot g_{\text{component}}, \quad \text{CLS} \le 0.10$$

```text
function render_pattern_doc(pattern):
  emit_section(data_ds_section = "patterns", data_ds_pattern = pattern.slug)
  emit_live_pattern_preview(pattern)
  emit_composition_rules(pattern.components, pattern.responsive_rules)
```

## Grounded References & Standards
- **Heydon Pickering**, *Every Layout* (intrinsic multi-component composition).
- **Baymard Institute**, *Form & Navigation UX Benchmarks*.
