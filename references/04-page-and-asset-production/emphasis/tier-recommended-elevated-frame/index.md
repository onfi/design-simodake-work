# Emphasis: Tier Recommended Elevated Frame

`@references/04-page-and-asset-production/emphasis/tier-recommended-elevated-frame(elevation_level=3, scale_lift=1.03, border_width_px=2)`

## Intent & Definition
Distinguishes a recommended pricing tier or featured option from sibling cards by combining higher elevation, a crisp accent border, and a subtle vertical/scale lift.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `elevation_level` | integer | $2\text{–}4$ | `3` | Shadow elevation tier above sibling cards |
| `scale_lift` | multiplier | $1.00\text{–}1.06$ | `1.03` | Subtle scale-up relative to sibling cards |
| `border_width_px` | `px` | $1.5\text{–}3$ | `2` | Accent border thickness around the featured frame |

## Formula & Procedural Algorithm
The featured tier receives higher elevation $E_{\text{rec}} > E_{\text{sibling}}$ and a slight scale factor $s_{\text{lift}}$:
$$W_{\text{featured}} = s_{\text{lift}} \cdot W_{\text{sibling}}, \quad E_{\text{featured}} = E_{\text{sibling}} + 2$$

```text
function emphasize_recommended_tier(cards, rec_idx, scale_lift = 1.03, border_w = 2):
  for i, card in enumerate(cards):
    if i == rec_idx:
      set_elevation(card, 3); set_scale(card, scale_lift); set_border(card, border_w, accent_color)
    else:
      set_elevation(card, 1); set_scale(card, 1.00); set_border(card, 1, subtle_border)
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (Pricing tier hierarchy and elevation).
- **Andrew Somers / Myndex**, *APCA* ($|L^c| \ge 75$ on featured tier copy and CTA).
