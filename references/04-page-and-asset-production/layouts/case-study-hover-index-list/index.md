# Layout: Case Study Hover Index List

`@references/04-page-and-asset-production/layouts/case-study-hover-index-list(row_h=72px, preview_w=360px, preview_aspect=4/3)`

## Intent & Definition
Dense tabular index of project titles, years, and disciplines where pointer hover or keyboard focus reveals a floating or pinned visual preview without vertical layout shift.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `row_h` | length | $56\text{–}96\text{px}$ | `72px` | Uniform row height for scannable index |
| `preview_w` | length | $280\text{–}480\text{px}$ | `360px` | Width of the hover-triggered preview frame |
| `preview_aspect` | ratio | $4/3\text{–}16/9$ | `4/3` | Aspect ratio of the preview image |

## Formula & Procedural Algorithm
$$y_{\text{row}}(i) = i \cdot H_{\text{row}}, \quad H_{\text{preview}} = \frac{W_{\text{preview}}}{\text{preview\_aspect}}$$

```text
function resolve_hover_index(rows, pointer_x, pointer_y, row_h, prev_w, aspect):
  idx = floor(pointer_y / row_h)
  prev_h = prev_w / aspect
  prev_pos = (pointer_x + 24, pointer_y - prev_h / 2)
  return (idx, rect(prev_pos[0], prev_pos[1], prev_w, prev_h))
```

## Grounded References & Standards
- **Josef Müller-Brockmann (1981)**, *Grid Systems in Graphic Design* (Tabular Index).
- **W3C ARIA Authoring Practices**, Keyboard-Accessible Listbox & Preview.
