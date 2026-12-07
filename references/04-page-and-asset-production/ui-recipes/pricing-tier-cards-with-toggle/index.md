# UI Recipe: Pricing Tier Cards with Toggle

`@references/04-page-and-asset-production/ui-recipes/pricing-tier-cards-with-toggle(tier_count=3, annual_discount_pct=20, anchor_idx=1)`

## Intent & Definition
Presents 2–4 pricing tiers with a monthly/annual billing toggle, clear anchor tier highlighting, and aligned CTA baselines.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `tier_count` | count | $2$–$4$ | `3` | Number of pricing tiers (bounded by Hick–Hyman) |
| `annual_discount_pct` | percent | $10$–$35$ | `20` | Displayed savings percentage for annual billing |
| `anchor_idx` | index | $0$–$3$ | `1` | Index of the recommended/highlighted tier |

## Formula & Procedural Algorithm
$$ P_{\text{annual\_mo}} = P_{\text{monthly}} \cdot \left(1 - \frac{\text{annual\_discount\_pct}}{100}\right) $$

```text
function render_pricing_tiers(tiers, is_annual, anchor_idx = 1):
  assert 2 <= len(tiers) <= 4
  for i, tier in enumerate(tiers):
    price = tier.monthly * (0.8 if is_annual else 1.0)
    draw_tier_card(tier, price, highlighted = (i == anchor_idx), align_cta_bottom = true)
```

## Grounded References & Standards
- **Hick–Hyman Law**, *Decision Latency Bound ($n \le 4$ Tiers)*.
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (pricing card hierarchy).
