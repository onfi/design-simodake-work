# Design System Part: LLM Semantic HTML Markers

`@references/05-export/design-system-parts/llm-semantic-html-markers(schema_prefix=data-ds, embed_json=true)`

## Intent & Definition
- Defines the machine-parseable HTML attribute and ARIA contract so LLMs can extract tokens, component anatomy, and code snippets directly from the HTML design system without separate Markdown/JSON duplication.
- Pairs `data-ds-section`, `data-ds-component`, `data-ds-pattern`, `data-ds-snippet`, `data-ds-format`, and `<script type="application/json" data-ds-tokens>` with standard ARIA landmarks.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `schema_prefix` | string | `data-ds` | `data-ds` | Custom attribute namespace prefix |
| `embed_json` | boolean | `true`, `false` | `true` | Embed structured token JSON in `<script>` |

## Formula & Procedural Algorithm
Every extractable node $e$ carries a deterministic `(role, identifier, format)` tuple:
$$\text{Extract}(e) = \big(e.\text{attr}(\texttt{data-ds-*}),\; e.\text{attr}(\texttt{aria-label}),\; e.\text{attr}(\texttt{data-ds-format})\big)$$

```text
function validate_llm_ds_markers(html_doc):
  assert html_doc.query("[data-ds-section]") is not empty
  assert html_doc.query("script[type='application/json'][data-ds-tokens]") is not empty
  for code_el in html_doc.query("code[data-ds-snippet]"):
    assert code_el.has_attr("data-ds-format")
```

## Grounded References & Standards
- **W3C**, *HTML Living Standard (`data-*` Custom Data Attributes)* & *WAI-ARIA 1.2*.
- **W3C**, *Design Tokens Format Module*.
