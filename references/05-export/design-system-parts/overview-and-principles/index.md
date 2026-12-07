# Design System Part: Overview & Principles

`@references/05-export/design-system-parts/overview-and-principles(scale_tier=standard, include_quickstart=true)`

## Intent & Definition
- Entry-point page (`index.html`) of the generated design system, presenting project identity, core design principles, setup quickstart, and scale-adaptive navigation to all sibling pages.
- Tagged with `data-ds-section="overview"` and `<nav aria-label="Design System Navigation">` for both human and LLM traversal.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_tier` | enum | `compact`, `standard`, `enterprise` | `standard` | Multi-page vs. compact page count |
| `include_quickstart` | boolean | `true`, `false` | `true` | Include setup & LLM extraction quickstart |

## Formula & Procedural Algorithm
Navigation breadth $N_{\text{nav}}$ stays within working-memory bounds ($3 \le N_{\text{nav}} \le 8$):
$$N_{\text{pages}} = \begin{cases} 2 & \text{if } \text{scale} = \text{compact} \\ 5 & \text{if } \text{scale} = \text{standard} \\ 9 & \text{if } \text{scale} = \text{enterprise} \end{cases}$$

```text
function render_ds_overview(meta, scale_tier = "standard"):
  emit_landmark("main", data_ds_section = "overview", aria_label = "Design System Overview")
  emit_principles_grid(meta.principles)
  emit_page_index_links(scale_tier)
```

## Grounded References & Standards
- **W3C**, *HTML Living Standard* & *WAI-ARIA Landmark Regions*.
- **George A. Miller (1956)**, *Information Chunking* ($N \le 7 \pm 2$).
