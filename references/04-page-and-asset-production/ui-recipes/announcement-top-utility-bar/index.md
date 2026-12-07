# UI Recipe: Announcement Top Utility Bar

`@references/04-page-and-asset-production/ui-recipes/announcement-top-utility-bar(bar_h_dp=36, dismissible=true, max_chars=90)`

## Intent & Definition
Renders a slim, dismissible top-of-viewport banner for product launches, maintenance notices, or promotions without crowding the primary navbar.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `bar_h_dp` | dp | $32$–$44$ | `36` | Height of the top utility bar |
| `dismissible` | boolean | `true`/`false` | `true` | Includes a `44 dp` close button |
| `max_chars` | chars | $50$–$110$ | `90` | Character cap to prevent multi-line wrapping |

## Formula & Procedural Algorithm
$$ L_{\text{text}} \le \text{max\_chars}, \quad H_{\text{bar}} = 36\text{ dp} $$

```text
function render_announcement_bar(message, link, dismissed):
  if dismissed:
    return null
  draw_top_bar(height = 36, text = truncate(message, 90), cta = link)
  draw_dismiss_button(hitbox = 44)
```

## Grounded References & Standards
- **Nielsen Norman Group (NN/g)**, *Top-of-Page Announcement Banners*.
- **Fitts's Law**, *44 dp Dismiss Target*.
