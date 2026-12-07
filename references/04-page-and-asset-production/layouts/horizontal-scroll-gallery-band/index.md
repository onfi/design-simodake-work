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
On the normalized track canvas $\Omega = [0, 1]^2$ mapped via $(X, Y) = (uW_{\text{track}}, vH)$ with $W_{\text{track}} = N \cdot W_{\text{card}} + (N - 1) g$, let $w_c = W_{\text{card}} / W_{\text{track}}$ and $\tilde{g} = g / W_{\text{track}}$. Each card $k \in \{0, \dots, N-1\}$ and the visible viewport window occupy:
$$R_{\text{card}, k} = [k(w_c + \tilde{g}),\, k(w_c + \tilde{g}) + w_c] \times [0, 1] \subset \Omega, \quad R_{\text{vp}} = [u_s,\, u_s + W_{\text{vp}}/W_{\text{track}}] \times [0, 1] \subset \Omega$$
with $\mu(R_{\text{card}, k}) = w_c$ and snap-aligned coordinate $u_{\text{snap}}(k) = k(w_c + \tilde{g})$.

```text
function layout_horizontal_band(N, W_vp, card_w, gap, scroll_x):
  track_w = N * card_w + (N - 1) * gap
  wc = card_w / track_w
  g_norm = gap / track_w
  u_scroll = scroll_x / track_w
  active_idx = clamp(round(u_scroll / (wc + g_norm)), 0, N - 1)
  u_snap = active_idx * (wc + g_norm)
  R_cards = [omega_rect(k * (wc + g_norm), k * (wc + g_norm) + wc, 0, 1) for k in range(N)]
  R_vp = omega_rect(u_snap, u_snap + W_vp / track_w, 0, 1)
  return (track_w, u_snap, R_cards, R_vp)
```

## Grounded References & Standards
- **W3C CSS Scroll Snap Module Level 1**, Snapport & Snap Area Alignment.
- **Ben Shneiderman (1996)**, *The Eyes Have It* (Overview & Panning).
