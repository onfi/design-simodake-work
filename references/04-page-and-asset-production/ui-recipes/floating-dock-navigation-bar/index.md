# UI Recipe: Floating Dock Navigation Bar

`@references/04-page-and-asset-production/ui-recipes/floating-dock-navigation-bar(dock_h_dp=56, item_count=5, hitbox_dp=44)`

## Intent & Definition
Provides a compact, centered floating navigation pill anchored near the bottom or top of the viewport for quick route switching.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `dock_h_dp` | dp | $48$–$64$ | `56` | Overall height of the floating dock pill |
| `item_count` | count | $3$–$6$ | `5` | Number of primary navigation items |
| `hitbox_dp` | dp | $44$–$52$ | `44` | Minimum touch target for each dock item |

## Formula & Procedural Algorithm
$$ W_{\text{dock}} = \sum_{i=1}^{n} W_i + (n - 1) \cdot g + 2 p_x, \quad n \in [3, 6] $$

```text
function render_floating_dock(items, active_route):
  assert 3 <= len(items) <= 6
  draw_pill_container(height = 56, backdrop_blur = true)
  for item in items:
    draw_dock_item(item, active = (item.route == active_route), hitbox >= 44)
```

## Grounded References & Standards
- **Hick–Hyman Law**, *Compact Navigation Bound ($n \le 6$)*.
- **Fitts's Law**, *44 dp Touch Targets in Floating Controls*.
