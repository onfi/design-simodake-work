# Layout Primitive: Scroll Snap Track

`@references/00-layout-primitives/scroll-snap-track(snap_align=start, gap_px=16, peek_ratio=0.15)`

## Intent & Definition
- Native horizontal or vertical scroll-snap track primitive for carousels, card rails, and full-viewport slide decks without heavy JS scroll hijacking.
- Leaves a deliberate `peek_ratio` of the next card visible to signal horizontal scrollability.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `snap_align` | enum | `start`, `center` | `start` | Child snap alignment point |
| `gap_px` | px | $8$–$32$ | `16` | Gap between track items |
| `peek_ratio` | ratio | $0.08$–$0.25$ | `0.15` | Visible fraction of next off-screen item |

## Formula & Procedural Algorithm
Item width $W_{\text{item}}$ leaves a visible peek of the adjacent item inside viewport $W_{\text{view}}$:
$$W_{\text{item}} = \frac{W_{\text{view}} - N_{\text{vis}} \cdot g}{N_{\text{vis}} + \rho_{\text{peek}}}$$

```text
function render_scroll_snap_track(items, w_view, n_vis = 3, peek = 0.15):
  w_item = (w_view - n_vis * 16) / (n_vis + peek)
  draw_scroll_container(snap_type = "x mandatory", gap = 16)
  for item in items:
    draw_snap_child(item, width = w_item, snap_align = "start")
```

## Grounded References & Standards
- **W3C**, *CSS Scroll Snap Module Level 1*.
- **Nielsen Norman Group**, *Horizontal Scrolling & Carousel Affordances*.
