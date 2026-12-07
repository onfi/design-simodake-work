# Component: Collapsible Sidebar Rail

`@references/03-detailed-style-definition/components/collapsible-sidebar-rail(expanded_px=240, collapsed_px=64, item_height_dp=40)`

## Intent & Definition
- Persistent vertical navigation rail for web applications, dashboards, and documentation portals, supporting full-label expanded mode and icon-only collapsed mode with tooltips.
- Groups links into scannable sections with active indicator pills and keyboard shortcut hints.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `expanded_px` | px | $220$–$280$ | `240` | Width in expanded label+icon state |
| `collapsed_px` | px | $56$–$72$ | `64` | Width in collapsed icon-only rail state |
| `item_height_dp` | dp | $36$–$44$ | `40` | Vertical nav item row height |

## Formula & Procedural Algorithm
Main content viewport width $W_{\text{main}}$ adapts dynamically to rail width $W_{\text{rail}}$:
$$W_{\text{main}} = W_{\text{viewport}} - W_{\text{rail}}, \quad W_{\text{rail}} \in \{W_{\text{collapsed}}, W_{\text{expanded}}\}$$

```text
function render_sidebar_rail(sections, is_collapsed, active_route):
  w = 64 if is_collapsed else 240
  draw_aside(width = w, transition_ms = 200)
  for sec in sections:
    if not is_collapsed: draw_section_label(sec.title)
    for item in sec.items:
      draw_nav_item(item, icon_only = is_collapsed, active = (item.route == active_route))
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA Landmark Regions* (`<nav aria-label="Sidebar">`).
- **Heydon Pickering**, *Every Layout — The Sidebar Primitive*.
