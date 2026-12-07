# Component Deep-Dive: Navigation & Wayfinding

`@references/03-detailed-style-definition/components/navigation-and-wayfinding(contrast_floor=75, scale_factor=1.0)`

## Intent & Definition


## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `contrast_floor` | APCA $|L^c|$ | $45$–$105$ | `75` | Minimum luminance contrast floor |
| `scale_factor` | multiplier | $0.5$–$2.0$ | `1.0` | Proportional scaling multiplier |

## Formula & Procedural Algorithm
```text
function handle_tablist_key(tabs, active_idx, key):
  if key == "ArrowRight": return (active_idx + 1) % len(tabs)
  if key == "ArrowLeft":  return (active_idx - 1 + len(tabs)) % len(tabs)
  if key == "Home":       return 0
  if key == "End":        return len(tabs) - 1
```

## Grounded References & Standards
- **W3C**, *WAI-ARIA Authoring Practices Guide (APG)* (Tabs, Breadcrumb, Navigation).
- **Hick (1952) & Hyman (1953)**, choice-reaction entropy bounds.
