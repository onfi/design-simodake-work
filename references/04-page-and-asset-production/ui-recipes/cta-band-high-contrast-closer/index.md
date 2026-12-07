# UI Recipe: CTA Band High-Contrast Closer

`@references/04-page-and-asset-production/ui-recipes/cta-band-high-contrast-closer(contrast_floor=85, pad_y_dp=80, max_actions=2)`

## Intent & Definition
Anchors the bottom of a marketing page with a high-contrast surface, concise headline, and 1–2 primary conversion actions.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $75$–$95$ | `85` | Minimum contrast between closer surface and headline |
| `pad_y_dp` | dp | $56$–$112$ | `80` | Top and bottom internal padding of the closer band |
| `max_actions` | count | $1$–$2$ | `2` | Maximum number of CTA buttons in the band |

## Formula & Procedural Algorithm
$$ \text{APCA}(C_{\text{text}}, C_{\text{bg}}) \ge 85, \quad n_{\text{CTA}} \in \{1, 2\} $$

```text
function render_closer_band(headline, subcopy, actions):
  assert 1 <= len(actions) <= 2
  draw_high_contrast_container(pad_y = 80)
  draw_centered_stack(headline, subcopy, actions)
```

## Grounded References & Standards
- **W3C WCAG / APCA**, *High-Contrast Callout Surfaces*.
- **Nielsen Norman Group (NN/g)**, *Landing Page Conversion Closers*.
