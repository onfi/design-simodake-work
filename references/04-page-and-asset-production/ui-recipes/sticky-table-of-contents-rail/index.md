# UI Recipe: Sticky Table of Contents Rail

`@references/04-page-and-asset-production/ui-recipes/sticky-table-of-contents-rail(rail_w_dp=220, top_offset_dp=88, max_depth=3)`

## Intent & Definition
Tracks reading progress through long-form documentation or articles with a sticky side rail that highlights the active heading.

## Parameters
| Parameter | Type / Unit | Valid Range | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rail_w_dp` | dp | $180$–$260$ | `220` | Width of the sticky TOC rail |
| `top_offset_dp` | dp | $64$–$120$ | `88` | Sticky top offset below fixed site header |
| `max_depth` | levels | $2$–$3$ | `3` | Maximum heading depth (`h2`–`h3` or `h2`–`h4`) |

## Formula & Procedural Algorithm
$$ \text{active\_id} = \arg\max_{h \in H} \{ h.\text{top} \mid h.\text{top} \le \text{top\_offset\_dp} + 16 \} $$

```text
function update_sticky_toc(headings, scroll_y, top_offset = 88):
  active = find_last_heading_above(headings, scroll_y + top_offset + 16)
  for h in headings:
    draw_toc_link(h.text, indent = h.level - 2, active = (h.id == active.id))
```

## Grounded References & Standards
- **Nielsen Norman Group (NN/g)**, *In-Page Table of Contents & Scrollspy*.
- **W3C WAI-ARIA**, *Landmark Navigation (`aria-label='Table of contents'`)*.
