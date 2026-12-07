# UI Recipe: Checkout Order Summary Split

`@references/04-page-and-asset-production/ui-recipes/checkout-order-summary-split(form_ratio=0.58, sticky_summary=true, hitbox_dp=48)`

## Intent & Definition
Splits checkout into a focused payment/shipping form on the left and a sticky itemized order summary with promo and tax breakdown on the right.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `form_ratio` | ratio | $0.55$–$0.65$ | `0.58` | Width fraction allocated to the checkout form column |
| `sticky_summary` | boolean | `true`/`false` | `true` | Keeps the order total visible while completing the form |
| `hitbox_dp` | dp | $44$–$56$ | `48` | Minimum height of form inputs and the Pay CTA |

## Formula & Procedural Algorithm
$$ T_{\text{total}} = \sum_i (p_i \cdot q_i) - D_{\text{promo}} + T_{\text{tax}} + S_{\text{shipping}} $$

```text
function render_checkout_split(cart_items, promo, tax, shipping):
  subtotal = sum(item.price * item.qty for item in cart_items)
  total = subtotal - promo + tax + shipping
  draw_two_col_checkout(left = payment_form(ratio = 0.58), right = sticky_summary(total))
```

## Grounded References & Standards
- **Baymard Institute**, *Checkout Layout & Order Summary Benchmarks*.
- **W3C WCAG 2.2**, *Accessible Form Labels & Error Summaries*.
