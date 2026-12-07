# Emphasis Deep-Dive: Badges, Ribbons & Callouts

`@references/04-page-and-asset-production/emphasis/badges-ribbons-and-callouts(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function place_floating_pill(card_rect, pill_w, pill_h = 24):
  x = card_rect.x + (card_rect.w - pill_w) / 2
  y = card_rect.y - pill_h / 2
  draw_pill(x, y, pill_w, pill_h, radius = 9999)
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (Badges, Callouts, Accent Borders).
- **W3C**, *WCAG 2.2 SC 1.4.3* (contrast on inverted bands & badges).
