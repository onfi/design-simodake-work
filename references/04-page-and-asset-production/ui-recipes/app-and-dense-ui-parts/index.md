# UI Recipe: App & Dense UI Parts

`@references/04-page-and-asset-production/ui-recipes/app-and-dense-ui-parts(scale_factor=1.0, contrast_floor=75)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional geometric scaling factor |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |

## Formula & Procedural Algorithm
```text
function filter_command_palette(query, items, max_results = 8):
  scored = [(fuzzy_score(query, it.title), it) for it in items if matches(query, it)]
  return [it for (_, it) in sort_desc(scored)[:max_results]]
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA APG* (Combobox, Tabs, Tooltip).
- **Edward R. Tufte (2006)**, *Beautiful Evidence* (Sparklines).
