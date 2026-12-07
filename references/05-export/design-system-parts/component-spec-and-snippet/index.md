# Design System Part: Component Spec & Snippet

`@references/05-export/design-system-parts/component-spec-and-snippet(snippet_format=inline-style-html, include_states=true)`

## Intent & Definition
- Renders each UI component in `components.html` with 5 standardized blocks: Live Preview, Anatomy, 8-State FSM matrix, Do/Don't rules, and a copy-ready `<pre><code data-ds-snippet="..." data-ds-format="...">` block.
- Defaults to self-contained HTML with inline `<style>` inside `<code>`, or adapts to the host repository's stack (JSX, SFC, class CSS, Sass, etc.).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `snippet_format` | enum | `inline-style-html`, `react-jsx`, `vue-sfc`, `class-css`, `sass` | `inline-style-html` | Output syntax inside `<code>` |
| `include_states` | boolean | `true`, `false` | `true` | Render all 8 FSM states |

## Formula & Procedural Algorithm
Component completeness $Q_{\text{comp}}$ requires all 5 documentation blocks and motor-safe hitbox $\ge 44\times 44\text{ dp}$:
$$Q_{\text{comp}} = \mathbb{I}[\text{preview}] \cdot \mathbb{I}[\text{anatomy}] \cdot \mathbb{I}[\text{states}] \cdot \mathbb{I}[\text{do\_dont}] \cdot \mathbb{I}[\text{code}]$$

```text
function render_component_doc(comp, snippet_format = "inline-style-html"):
  emit_article(data_ds_component = comp.slug, aria_label = comp.title)
  emit_live_preview(comp)
  emit_state_matrix(comp.states)
  emit_code_block(format_snippet(comp, snippet_format), data_ds_format = snippet_format)
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA Authoring Practices Guide (APG)*.
- **W3C**, *WCAG 2.2 SC 2.5.5 Target Size* ($44\times 44\text{ dp}$).
