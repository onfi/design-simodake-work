# UI Recipe: Accordion FAQ with Search

`@references/04-page-and-asset-production/ui-recipes/accordion-faq-with-search(default_open=0, search_debounce_ms=150, hitbox_dp=48)`

## Intent & Definition
Combines a live keyword filter input with accessible disclosure accordions so users can locate and expand answers without page reload.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `default_open` | index | $-1$–$5$ | `0` | Index of initially expanded item (`-1` for all closed) |
| `search_debounce_ms` | ms | $100$–$300$ | `150` | Debounce delay before filtering FAQ items |
| `hitbox_dp` | dp | $44$–$56$ | `48` | Minimum height of each accordion trigger row |

## Formula & Procedural Algorithm
$$ \text{visible\_items} = \{ q \in Q \mid \text{query} \subseteq \text{normalize}(q.\text{title} \parallel q.\text{body}) \} $$

```text
function filter_and_render_faq(items, query):
  matches = [x for x in items if matches_query(x, query)]
  for item in matches:
    draw_accordion_row(item.question, item.answer, expanded = item.open, min_h = 48)
```

## Grounded References & Standards
- **W3C WAI-ARIA Authoring Practices**, *Accordion Pattern (`aria-expanded`, `aria-controls`)*.
- **Nielsen Norman Group (NN/g)**, *Accordions on Desktop & Mobile*.
