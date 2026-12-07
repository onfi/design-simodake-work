# Component: Text Input and Field Anatomy

`@references/03-detailed-style-definition/components/text-input-and-field-anatomy(field_height_dp=44, label_gap_px=6, font_size_px=16)`

## Intent & Definition
- Single-line and multi-line text entry fields with persistent top labels, optional helper text, inline `onBlur` validation, and explicit error messaging.
- Enforces $\ge 16\text{ px}$ input font size to prevent mobile browser auto-zoom and avoids placeholder-as-label anti-patterns.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `field_height_dp` | dp | $40$–$52$ | `44` | Input box height for comfortable tap/click |
| `label_gap_px` | px | $4$–$8$ | `6` | Vertical gap between persistent label and input box |
| `font_size_px` | px | $16$–$18$ | `16` | Minimum input text size (prevents mobile zoom) |

## Formula & Procedural Algorithm
Total field vertical footprint $H_{\text{total}}$ accounts for label, input, and validation message slot:
$$H_{\text{total}} = H_{\text{label}} + G_{\text{label}} + H_{\text{field}} + G_{\text{msg}} + H_{\text{msg}}$$

```text
function render_text_field(label, value, error_msg, field_h = 44):
  draw_persistent_label(label, margin_bottom = 6)
  border_color = ERROR_RED if error_msg else NEUTRAL_300
  draw_input_box(h = field_h, font_size >= 16, border = border_color)
  if error_msg:
    draw_error_with_icon(error_msg, role = "alert")
```

## Grounded References & Standards
- **Baymard Institute**, *Form Usability & Inline Validation Benchmarks* (persistent labels + `onBlur` validation).
- **W3C**, *WCAG 2.2 SC 3.3.1 Error Identification* & *SC 3.3.2 Labels or Instructions*.
