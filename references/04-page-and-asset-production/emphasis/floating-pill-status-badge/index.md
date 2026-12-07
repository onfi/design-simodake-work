# Emphasis: Floating Pill Status Badge

`@references/04-page-and-asset-production/emphasis/floating-pill-status-badge(pill_height=24, overlap_ratio=0.5, contrast_floor=75)`

## Intent & Definition
Positions a compact capsule badge straddling the top border of a card or container to signal status (e.g., "Most Popular", "New", "Beta") without consuming internal layout height or crowding the card header.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `pill_height` | `px` | $20\text{–}32$ | `24` | Vertical height of the capsule badge |
| `overlap_ratio` | ratio | $0.25\text{–}0.75$ | `0.5` | Fraction of pill height overlapping the top edge |
| `contrast_floor` | APCA $|L^c|$ | $60\text{–}105$ | `75` | Minimum luminance contrast between pill text and fill |

## Formula & Procedural Algorithm
The badge center aligns horizontally with the parent container, while its vertical origin is offset upward by $\Delta y = h_{\text{pill}} \cdot r_{\text{overlap}}$:
$$x_{\text{pill}} = x_{\text{card}} + \frac{w_{\text{card}} - w_{\text{pill}}}{2}, \quad y_{\text{pill}} = y_{\text{card}} - h_{\text{pill}} \cdot r_{\text{overlap}}$$

```text
function place_floating_pill_badge(card_rect, pill_w, pill_h = 24, overlap_ratio = 0.5):
  x = card_rect.x + (card_rect.w - pill_w) / 2
  y = card_rect.y - pill_h * overlap_ratio
  draw_capsule(x, y, pill_w, pill_h, radius = 9999)
  assert apca_contrast(pill_fg, pill_bg) >= 75
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (Badges, overlapping container borders).
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ for small uppercase badge labels).
