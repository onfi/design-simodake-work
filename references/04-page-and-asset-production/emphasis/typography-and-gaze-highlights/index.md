# Emphasis Deep-Dive: Typography & Gaze Highlights

`@references/04-page-and-asset-production/emphasis/typography-and-gaze-highlights(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function draw_gaze_arrow(label_pt, cta_rect):
  end_pt = (cta_rect.x - 8, cta_rect.y + cta_rect.h / 2)
  ctrl = ((label_pt.x + end_pt.x) / 2, label_pt.y - 24)
  draw_quadratic_bezier(label_pt, ctrl, end_pt, arrow_head = true)
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (Size/Weight/Color scalar emphasis).
- **Björn Ottosson (2020)**, *Oklab / OKLCH* (luminous gradient-clipped text).
