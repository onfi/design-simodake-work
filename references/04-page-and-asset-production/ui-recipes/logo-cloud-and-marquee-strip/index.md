# UI Recipe: Logo Cloud & Marquee Strip

`@references/04-page-and-asset-production/ui-recipes/logo-cloud-and-marquee-strip(logo_target_h=28, gap_dp=48, scroll_speed_dps=32)`

## Intent & Definition
Displays partner or customer wordmarks in a normalized horizontal strip or continuous infinite marquee without visual weight imbalance.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `logo_target_h` | dp | $20$–$40$ | `28` | Normalized optical height for each wordmark |
| `gap_dp` | dp | $24$–$72$ | `48` | Horizontal spacing between adjacent logos |
| `scroll_speed_dps` | dp/s | $16$–$64$ | `32` | Continuous marquee translation velocity when animated |

## Formula & Procedural Algorithm
$$ w_i = \text{logo\_target\_h} \cdot \frac{W_i}{H_i}, \quad T_{\text{loop}} = \frac{\sum_i (w_i + \text{gap\_dp})}{\text{scroll\_speed\_dps}} $$

```text
function layout_logo_marquee(logos, logo_target_h = 28, gap_dp = 48):
  items = []
  for logo in logos:
    w = logo_target_h * (logo.natural_w / logo.natural_h)
    items.append({logo: logo, w: w, h: logo_target_h, opacity: 0.65})
  return duplicate_track_for_seamless_loop(items, gap_dp)
```

## Grounded References & Standards
- **Adam Wathan & Steve Schoger (2018)**, *Refactoring UI* (desaturated logo strips & optical balance).
- **Nielsen Norman Group (NN/g)**, *Trust Signals & Social Proof Patterns*.
