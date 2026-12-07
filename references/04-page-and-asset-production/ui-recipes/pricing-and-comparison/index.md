# UI Recipe: Pricing Tiers & Comparison Matrices

`@references/04-page-and-asset-production/ui-recipes/pricing-and-comparison(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function update_pricing_display(tiers, is_annual, discount = 0.20):
  for t in tiers:
    price = round(t.monthly * (1 - discount)) if is_annual else t.monthly
    render_deemphasized_price(currency = "$", amount = price, period = "/mo")
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (Pricing & Comparison Tables).
- **Hick (1952) & Hyman (1953)**, choice-reaction bounds ($N \in [2, 4]$).
