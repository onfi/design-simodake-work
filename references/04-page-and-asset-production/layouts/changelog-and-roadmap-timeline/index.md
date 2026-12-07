# Layout: Changelog and Roadmap Timeline

`@references/04-page-and-asset-production/layouts/changelog-and-roadmap-timeline(spine_x=180px, node_r=6px, entry_gap=48px)`

## Intent & Definition
Chronological vertical spine anchoring dated release badges on the left with structured release notes, media previews, and status tags on the right.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `spine_x` | length | $120\text{–}240\text{px}$ | `180px` | Horizontal offset of the vertical timeline axis |
| `node_r` | length | $4\text{–}8\text{px}$ | `6px` | Radius of each chronological milestone marker |
| `entry_gap` | length | $32\text{–}64\text{px}$ | `48px` | Vertical spacing between consecutive releases |

## Formula & Procedural Algorithm
$$y_i = \sum_{k=0}^{i-1} (H_k + g_{\text{entry}}), \quad x_{\text{content}} = x_{\text{spine}} + 32\text{px}$$

```text
function layout_timeline(entries, spine_x, entry_gap):
  y = 0
  for entry in entries:
    date_box = rect(0, y, spine_x - 24, 24)
    node = circle(spine_x, y + 12, r=6)
    body = rect(spine_x + 32, y, content_w, entry.height)
    y += entry.height + entry_gap
```

## Grounded References & Standards
- **Edward Tufte (1983)**, *The Visual Display of Quantitative Information* (Chronological Axes).
- **Keep a Changelog (v1.1.0)**, Structured Release Note Taxonomy.
