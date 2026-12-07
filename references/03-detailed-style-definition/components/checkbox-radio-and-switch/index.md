# Component: Checkbox, Radio, and Switch

`@references/03-detailed-style-definition/components/checkbox-radio-and-switch(control_box_px=20, hitbox_dp=44, row_gap_px=12)`

## Intent & Definition
- Binary and single-choice selection controls: checkboxes (multi-select or indeterminate), radio buttons (mutually exclusive), and switches (immediate state commit without form submit).
- Pairs a crisp $18$–$20\text{ px}$ visual indicator with a full-row $44\text{ dp}$ clickable label target.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `control_box_px` | px | $16$–$24$ | `20` | Visual checkbox/radio box size |
| `hitbox_dp` | dp | $44$–$52$ | `44` | Minimum clickable row/target height |
| `row_gap_px` | px | $8$–$16$ | `12` | Vertical spacing between stacked options |

## Formula & Procedural Algorithm
Switch thumb travel distance $D_{\text{travel}}$ derives from track width $W_{\text{track}}$, thumb diameter $D_{\text{thumb}}$, and inner padding $P$:
$$D_{\text{travel}} = W_{\text{track}} - D_{\text{thumb}} - 2 P$$

```text
function render_selection_control(kind, checked, label, hitbox = 44):
  draw_row_wrapper(min_height = hitbox, gap = 10)
  if kind == "switch":
    draw_switch_track(w = 40, h = 22, thumb_offset = (18 if checked else 2))
  else:
    draw_box_or_circle(size = 20, checked = checked, contrast >= 3.0)
  draw_clickable_label(label)
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA APG — Checkbox, Radio Group, and Switch Patterns*.
- **W3C**, *WCAG 2.2 SC 1.4.11 Non-text Contrast* & *SC 2.5.5 Target Size*.
