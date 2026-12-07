# Layout: Horizontal Scroll Gallery Band

`@references/04-page-and-asset-production/layouts/horizontal-scroll-gallery-band(card_w=420px, gap=24px, snap_align=start)`

## Intent & Definition
Lateral media strip translating vertical wheel or touch gestures into horizontal translation with optional scroll-snap detents and edge fade affordances.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `card_w` | length | $280\text{–}640\text{px}$ | `420px` | Fixed or fluid width of each gallery item |
| `gap` | length | $16\text{–}32\text{px}$ | `24px` | Horizontal spacing between adjacent cards |
| `snap_align` | enum | `start` | `center` | `start` | Scroll-snap alignment detent per item |

## Formula & Procedural Algorithm
$$W_{\text{track}} = N \cdot W_{\text{card}} + (N - 1) \cdot g, \quad x_{\text{snap}}(k) = k \cdot (W_{\text{card}} + g)$$

```text
function layout_horizontal_band(N, card_w, gap, scroll_x):
  track_w = N * card_w + (N - 1) * gap
  active_idx = round(scroll_x / (card_w + gap))
  snap_x = clamp(active_idx, 0, N - 1) * (card_w + gap)
  return (track_w, snap_x)
```

## Grounded References & Standards
- **W3C CSS Scroll Snap Module Level 1**, Snapport & Snap Area Alignment.
- **Ben Shneiderman (1996)**, *The Eyes Have It* (Overview & Panning).
