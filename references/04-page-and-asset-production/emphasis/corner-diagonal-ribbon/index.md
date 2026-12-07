# Emphasis: Corner Diagonal Ribbon

`@references/04-page-and-asset-production/emphasis/corner-diagonal-ribbon(angle_deg=45, ribbon_width=28, inset_offset=24)`

## Intent & Definition
Anchors a rotated 45-degree band across the top-right or top-left corner of a clipped card to denote featured, promotional, or limited-edition status while preserving the rectangular reading grid.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `angle_deg` | degrees | $35\text{–}55$ | `45` | Rotation angle of the diagonal ribbon |
| `ribbon_width` | `px` | $22\text{–}36$ | `28` | Cross-sectional thickness of the ribbon band |
| `inset_offset` | `px` | $16\text{–}36$ | `24` | Perpendicular distance from the corner vertex |

## Formula & Procedural Algorithm
With the parent container clipped (`overflow: hidden`), the ribbon band length $L_{\text{band}}$ must exceed the corner diagonal span:
$$L_{\text{band}} \ge 2\sqrt{2} \cdot (d_{\text{inset}} + w_{\text{ribbon}}), \quad \theta = \pm 45^\circ$$

```text
function place_corner_ribbon(card_rect, angle_deg = 45, ribbon_w = 28, inset = 24):
  clip_to_rect(card_rect)
  cx = card_rect.x + card_rect.w - inset
  cy = card_rect.y + inset
  band_len = 2.83 * (inset + ribbon_w)
  draw_rotated_rect(cx, cy, band_len, ribbon_w, angle_deg)
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (Corner badges and clipped container accents).
- **W3C**, *WCAG 2.2 SC 1.4.3* (Minimum $4.5:1$ contrast on angled banner text).
