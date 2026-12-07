# UI Recipe: Faceted Search Sidebar Recipe

`@references/04-page-and-asset-production/ui-recipes/faceted-search-sidebar-recipe(sidebar_w_dp=260, max_visible_options=6, drawer_bp_dp=900)`

## Intent & Definition
Organizes multi-attribute filters into collapsible facet groups on desktop that transition into a slide-over drawer on smaller viewports.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `sidebar_w_dp` | dp | $220$–$320$ | `260` | Fixed width of the desktop filter sidebar |
| `max_visible_options` | count | $4$–$10$ | `6` | Options shown per facet before a 'Show more' toggle |
| `drawer_bp_dp` | dp | $768$–$1024$ | `900` | Viewport width below which sidebar becomes a modal drawer |

## Formula & Procedural Algorithm
$$ W_{\text{results}} = W_{\text{container}} - \text{sidebar\_w\_dp} - g $$

```text
function render_faceted_sidebar(facets, viewport_w):
  if viewport_w < 900:
    return render_filter_drawer_trigger(facets)
  for f in facets:
    draw_facet_group(f.title, f.options[:6], show_more = len(f.options) > 6)
```

## Grounded References & Standards
- **Baymard Institute**, *Faceted Search & Truncated Filter Lists*.
- **Nielsen Norman Group (NN/g)**, *Filters on Desktop vs. Mobile Drawers*.
