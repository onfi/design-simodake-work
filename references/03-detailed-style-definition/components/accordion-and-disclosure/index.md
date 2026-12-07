# Component: Accordion and Disclosure

`@references/03-detailed-style-definition/components/accordion-and-disclosure(allow_multiple=true, header_min_dp=48, duration_ms=220)`

## Intent & Definition
- Vertically stacked collapsible disclosure panels allowing users to expand or collapse secondary content sections in place.
- Uses semantic `<button>` headers inside headings with `aria-expanded` and `aria-controls`, rotating chevron affordance, and `reduced-motion` instant fallback.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `allow_multiple` | boolean | `true`, `false` | `true` | Allow multiple panels open simultaneously |
| `header_min_dp` | dp | $44$–$64$ | `48` | Minimum clickable header row height |
| `duration_ms` | ms | $150$–$320$ | `220` | Expand/collapse transition duration |

## Formula & Procedural Algorithm
Panel height animates smoothly between $0$ and measured content height $H_{\text{content}}$:
$$H(t) = H_{\text{content}} \cdot \text{ease}(t), \quad H_{\text{header}} \ge 44\text{ dp}$$

```text
function render_accordion_item(title, body, is_open, header_h = 48):
  draw_header_button(title, min_height = header_h, aria_expanded = is_open)
  draw_chevron(rotation_deg = (180 if is_open else 0))
  if is_open: draw_panel(body)
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA APG — Accordion (Sections With Show/Hide Functionality)*.
- **W3C**, *HTML `<details>` & `<summary>` Specification*.
