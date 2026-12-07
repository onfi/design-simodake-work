# Sidebar

`@references/00-layout-primitives/sidebar(side_width=260px, content_min_pct=50%, gap=1.5rem)`

## Intent & Definition
Pairs a fixed-basis sidebar ($W_{\text{side}}$) with a fluid main area ($W_{\text{main}}$), automatically collapsing into a vertical stack whenever the main area would shrink below `content_min_pct` of the container width. Use `Sidebar` for asymmetric 2-column layouts (docs nav + article, filter rail + catalog). Do not use `Sidebar` for 3+ equal columns (use `@references/00-layout-primitives/switcher`).

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `side_width` | length (`px` / `rem`) | `180px`–`400px` | `260px` | Intrinsic basis width of the sidebar slot |
| `content_min_pct` | percentage | `45%`–`65%` | `50%` | Minimum share of container width required by main content before wrapping |
| `gap` | length (`rem` / `px`) | $\ge 0$ | `1.5rem` | Space between sidebar and main area |

## Formula & Procedural Algorithm
Collapse threshold:
$$W_{\text{main}} = W_{\text{container}} - W_{\text{side}} - g, \quad \text{collapse} \iff W_{\text{main}} < \text{content\_min\_pct} \cdot W_{\text{container}}$$

```text
function layout_sidebar(container_W, side_W, content_min_pct, gap, side, main):
  main_W = container_W - side_W - gap
  if main_W >= content_min_pct * container_W:
    place(side, x = 0, y = 0, w = side_W)
    place(main, x = side_W + gap, y = 0, w = main_W)
  else:
    place(side, x = 0, y = 0, w = container_W)
    place(main, x = 0, y = side.height + gap, w = container_W)
```

## Grounded References & Standards
- **Heydon Pickering & Andy Bell**, *Every Layout* — *The Sidebar* (intrinsic container-driven 2-column collapse).
- **Jen Simmons**, *Intrinsic Web Design* (breakpoint-free asymmetric track sizing).
