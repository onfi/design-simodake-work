# Reel

`@references/00-layout-primitives/reel(card_w=280px, gap=1rem, peek_pct=0.15)`

## Intent & Definition
Smooth horizontal scroll-snap container for card carousels, media galleries, or wide comparison strips, registering explicit snap points and preserving a visible overflow affordance (partial next-card peek) so users immediately perceive horizontal scrollability. Use `Reel` when vertical space is scarce or items form a browsable sequence. Do not use `Reel` for primary navigation or critical reading prose.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `card_w` | length (`px` / `rem`) | `180px`–`420px` | `280px` | Fixed width of each card in the horizontal strip |
| `gap` | length (`rem` / `px`) | `8px`–`24px` | `1rem` | Horizontal gap between adjacent cards |
| `peek_pct` | ratio | `0.15`–`0.35` | `0.15` | Minimum visible fraction of the next off-edge card |

## Formula & Procedural Algorithm
Snap-point coordinate $x_i$ and peek affordance invariant:
$$x_i = i \cdot (W_{\text{card}} + g), \quad W_{\text{peek}} \ge 0.15 \cdot W_{\text{card}}$$

```text
function layout_reel(cards, card_W, gap):
  x = 0
  for card in cards:
    place(card, x = x, y = 0, w = card_W)
    register_snap_point(x)
    x += card_W + gap
```

## Grounded References & Standards
- **Heydon Pickering & Andy Bell**, *Every Layout* — *The Reel* (horizontal scroll-snap strip).
- **W3C CSS Scroll Snap Module Level 1** — `scroll-snap-type: x mandatory`, `scroll-snap-align: start`.
