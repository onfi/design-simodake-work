# Component: Inline and Standalone Link

`@references/03-detailed-style-definition/components/inline-and-standalone-link(underline_offset_px=3, external_icon=true)`

## Intent & Definition
- Navigational anchor controls: **Inline Links** embedded inside prose (always underlined or $\ge 3:1$ hue contrast + underline on hover/focus) and **Standalone Links** used in lists/headers with optional trailing arrow or external-link icon.
- Never relies on color alone to distinguish inline links from surrounding body text.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `underline_offset_px` | px | $2$–$5$ | `3` | Vertical offset between text baseline and underline |
| `external_icon` | boolean | `true`, `false` | `true` | Append external-link indicator when `target="_blank"` |

## Formula & Procedural Algorithm
Inline link legibility requires both body contrast and non-color differentiation:
$$|L^c(C_{\text{link}}, C_{\text{bg}})| \ge 75, \quad \text{CR}(C_{\text{link}}, C_{\text{body}}) \ge 3.0:1 \text{ or } \text{underline} = \text{true}$$

```text
function render_link(label, href, is_inline = true, is_external = false):
  underline = true if is_inline else false
  draw_anchor(label, href, underline = underline, offset = 3)
  if is_external: draw_external_icon(aria_label = "(opens in new tab)")
```

## Grounded References & Standards
- **W3C**, *WCAG 2.2 SC 1.4.1 Use of Color* & *SC 2.4.4 Link Purpose (In Context)*.
- **W3C**, *HTML `<a>` Element Specification*.
