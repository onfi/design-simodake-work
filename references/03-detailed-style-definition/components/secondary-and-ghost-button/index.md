# Component: Secondary and Ghost Button

`@references/03-detailed-style-definition/components/secondary-and-ghost-button(border_width_px=1, hover_tint_alpha=0.08, min_height_dp=44)`

## Intent & Definition
- Medium- and low-emphasis action controls used for supporting paths (e.g., "Cancel", "Learn more", "Export") alongside a Primary CTA without competing for focal dominance.
- Secondary buttons use a $1\text{ px}$ hairline border; Ghost buttons rely on typographic weight and subtle hover tinting.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `border_width_px` | px | $1$–$2$ | `1` | Hairline stroke width for secondary variant |
| `hover_tint_alpha` | ratio | $0.04$–$0.16$ | `0.08` | Background surface tint opacity on hover |
| `min_height_dp` | dp | $36$–$52$ | `44` | Minimum interactive hitbox height |

## Formula & Procedural Algorithm
Visual weight ratio $W_{\text{sec}} / W_{\text{pri}}$ stays below $0.45$ by eliminating solid fill luminance:
$$\Delta L_{\text{hover}} = \alpha_{\text{tint}} \cdot |L_{\text{ink}} - L_{\text{bg}}|, \quad \text{CR}_{\text{border}} \ge 3.0:1$$

```text
function render_supporting_button(variant, label, state, min_h = 44):
  bg_alpha = 0.08 if state == "hover" else (0.14 if state == "active" else 0.0)
  stroke = 1 if variant == "secondary" else 0
  draw_button_container(h = min_h, border = stroke, fill_alpha = bg_alpha)
  draw_label(label, apca_min = 60)
```

## Grounded References & Standards
- **W3C**, *WCAG 2.2 SC 1.4.11 Non-text Contrast* ($\ge 3.0:1$ for UI component boundaries).
- **W3C**, *WAI-ARIA Authoring Practices Guide (APG)* — Button Pattern.
