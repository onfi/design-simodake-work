# UI Recipe: FAQ Accordions, Steppers & Conversion Bands

`@references/04-page-and-asset-production/ui-recipes/faq-stepper-and-conversion(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function update_sticky_cta(scroll_y, hero_cta_bottom_y, footer_top_y, view_H):
  show = (scroll_y > hero_cta_bottom_y) and (scroll_y + view_H < footer_top_y)
  set_visible(sticky_bar, show)
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA APG* (Accordion / Disclosure pattern).
- **Baymard Institute**, *Multi-Step Checkout & Progress Indicators*.
